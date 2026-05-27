// ============================================
//   JALLIEN - Configuración de Firebase
//   Base de datos en la nube (tiempo real)
// ============================================
//
//   INSTRUCCIONES DE CONFIGURACIÓN:
//   1. Ve a https://console.firebase.google.com
//   2. Crea un nuevo proyecto llamado "jallien"
//   3. Ve a Configuración del Proyecto > Tus apps > Web
//   4. Copia los valores de firebaseConfig y pégalos aquí
//   5. Habilita Firestore Database en el menú lateral
//
// ============================================

// Importación de Firebase desde CDN (versión modular)
import { initializeApp }              from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection,
         addDoc, getDocs, query,
         orderBy }                    from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// --- Configuración del Proyecto Firebase ---
// ⚠️ IMPORTANTE: En producción, estos valores deben venir
//    de variables de entorno (.env) y NO subirse a GitHub.
//    Aquí se usan directamente solo para desarrollo local.
const firebaseConfig = {
    apiKey:            import.meta.env?.VITE_FIREBASE_API_KEY            || "TU_API_KEY_AQUI",
    authDomain:        import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN        || "tu-proyecto.firebaseapp.com",
    projectId:         import.meta.env?.VITE_FIREBASE_PROJECT_ID         || "tu-proyecto-id",
    storageBucket:     import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET     || "tu-proyecto.appspot.com",
    messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDER_ID || "000000000000",
    appId:             import.meta.env?.VITE_FIREBASE_APP_ID             || "1:000000000000:web:abc123"
};

// --- Inicialización de la App ---
const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);

// ============================================
//   FUNCIONES DE BASE DE DATOS
// ============================================

/**
 * Guarda un mensaje de contacto en Firestore.
 * Esta función es llamada desde script.js al enviar el formulario.
 *
 * @param {{ nombre: string, email: string, mensaje: string, fecha: string }} data
 * @returns {Promise<string|null>} ID del documento creado, o null si falla
 */
async function saveContactMessage(data) {
    try {
        const docRef = await addDoc(collection(db, "mensajes_contacto"), data);
        console.log("✅ Mensaje guardado en Firestore con ID:", docRef.id);
        return docRef.id;
    } catch (error) {
        console.error("❌ Error al guardar el mensaje:", error);
        return null;
    }
}

/**
 * Obtiene todos los mensajes de contacto de Firestore,
 * ordenados del más reciente al más antiguo.
 *
 * @returns {Promise<Array>} Lista de mensajes
 */
async function getContactMessages() {
    try {
        const q        = query(collection(db, "mensajes_contacto"), orderBy("fecha", "desc"));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("❌ Error al obtener mensajes:", error);
        return [];
    }
}

/**
 * Guarda un pedido del carrito en Firestore.
 *
 * @param {{ items: Array, total: number, fecha: string }} orderData
 * @returns {Promise<string|null>} ID del pedido creado
 */
async function saveOrder(orderData) {
    try {
        const docRef = await addDoc(collection(db, "pedidos"), orderData);
        console.log("✅ Pedido guardado con ID:", docRef.id);
        return docRef.id;
    } catch (error) {
        console.error("❌ Error al guardar el pedido:", error);
        return null;
    }
}

// Exportar funciones para que script.js pueda usarlas
export { saveContactMessage, getContactMessages, saveOrder };
