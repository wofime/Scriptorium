// Couche P2P (PeerJS / WebRTC).
// L'hôte possède un identifiant de salon ; les invités s'y connectent directement.
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const OPEN_TIMEOUT = 15000;
const CONNECT_TIMEOUT = 20000;

export class Room {
  peer = null;
  isHost = false;
  code = '';
  conns = new Map();
  hostConn = null;
  onmsg = null;
  onleave = null;
  onclose = null;

  async host() {
    this.#resetState();
    for (let attempt = 0; attempt < 8; attempt++) {
      const code = Array.from({ length: 4 }, () => LETTERS[Math.random() * LETTERS.length | 0]).join('');
      try {
        await this.#open('mj-' + code);
        this.isHost = true;
        this.code = code;
        this.peer.on('connection', conn => this.#acceptGuest(conn));
        return code;
      } catch (error) {
        this.#destroyPeer();
        if (error.type !== 'unavailable-id') throw this.#friendlyError(error, 'Impossible de créer le salon.');
      }
    }
    throw new Error('Impossible de trouver un code de salon disponible. Réessaie.');
  }

  async join(rawCode) {
    this.#resetState();
    const code = String(rawCode || '').toUpperCase().replace(/[^A-Z]/g, '').trim();
    if (!/^[A-Z]{4}$/.test(code)) throw new Error('Entre un code valide de 4 lettres.');
    this.code = code;

    await this.#open();
    const conn = this.peer.connect('mj-' + code, { reliable: true, serialization: 'json' });
    this.hostConn = conn;

    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => finish(new Error('Délai dépassé : salon introuvable ou hôte hors ligne. Vérifie le code et réessaie.')), CONNECT_TIMEOUT);
      const finish = error => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (error) {
          try { conn.close(); } catch {}
          this.hostConn = null;
          reject(error);
        } else {
          resolve();
        }
      };

      conn.on('open', () => finish());
      conn.on('data', data => this.onmsg?.(data));
      conn.on('close', () => {
        this.hostConn = null;
        if (settled) this.onclose?.();
        else finish(new Error('La connexion au salon a été fermée.'));
      });
      conn.on('error', error => finish(this.#friendlyError(error, 'La connexion au salon a échoué.')));
      this.peer.on('error', error => {
        // Les erreurs du serveur de signalisation peuvent arriver pendant la connexion.
        if (!settled) finish(this.#friendlyError(error, 'Impossible de joindre ce salon.'));
      });
    });
  }

  #acceptGuest(conn) {
    // Les écouteurs sont installés dès réception, avant même l'ouverture complète,
    // pour ne pas perdre le premier message "join" envoyé par un invité.
    conn.on('data', data => this.onmsg?.(data, conn.peer));
    conn.on('open', () => this.conns.set(conn.peer, conn));
    conn.on('close', () => {
      this.conns.delete(conn.peer);
      this.onleave?.(conn.peer);
    });
    conn.on('error', () => {
      this.conns.delete(conn.peer);
      this.onleave?.(conn.peer);
    });
  }

  #open(id) {
    return new Promise((resolve, reject) => {
      if (typeof Peer === 'undefined') {
        reject(new Error('PeerJS ne s’est pas chargé. Vérifie ta connexion Internet puis actualise la page.'));
        return;
      }

      let settled = false;
      const peer = id ? new Peer(id, { debug: 1 }) : new Peer({ debug: 1 });
      this.peer = peer;
      const timer = setTimeout(() => finish(new Error('Le serveur de connexion P2P ne répond pas. Réessaie dans quelques instants.')), OPEN_TIMEOUT);
      const finish = error => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (error) reject(error);
        else resolve();
      };

      peer.on('open', () => finish());
      peer.on('error', error => {
        if (!settled) finish(error);
      });
      peer.on('disconnected', () => {
        // PeerJS peut se reconnecter automatiquement ; on ne coupe pas une partie
        // déjà établie pour une simple perte momentanée du serveur de signalisation.
      });
    });
  }

  #friendlyError(error, fallback) {
    const type = error?.type || '';
    if (type === 'peer-unavailable') return new Error('Salon introuvable. Vérifie le code ou demande à l’hôte de recréer le salon.');
    if (type === 'network' || type === 'server-error' || type === 'socket-error') return new Error('Le serveur P2P est momentanément inaccessible. Vérifie ta connexion Internet et réessaie.');
    if (error?.message && !type) return error;
    return new Error(fallback);
  }

  #resetState() {
    this.#destroyPeer();
    this.isHost = false;
    this.code = '';
    this.conns.clear();
    this.hostConn = null;
    this.onmsg = null;
    this.onleave = null;
    this.onclose = null;
  }

  #destroyPeer() {
    if (this.peer && !this.peer.destroyed) this.peer.destroy();
    this.peer = null;
  }

  get id() { return this.peer?.id || null; }
  send(data) {
    if (this.hostConn?.open) this.hostConn.send(data);
  }
  broadcast(data) {
    this.conns.forEach(conn => {
      if (conn.open) conn.send(data);
    });
  }
  close() {
    this.conns.forEach(conn => conn.close());
    this.conns.clear();
    this.hostConn?.close();
    this.hostConn = null;
    this.#destroyPeer();
  }
}
