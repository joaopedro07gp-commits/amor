import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();

const db = admin.firestore();

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'SEU_EMAIL_ADMIN@exemplo.com';

const requireAdmin = (auth: any, context: functions.https.CallableContext) => {
  if (!auth || !auth.token) {
    throw new functions.https.HttpsError('unauthenticated', 'Usuário não autenticado.');
  }
  if (auth.token.email !== ADMIN_EMAIL) {
    throw new functions.https.HttpsError('permission-denied', 'Apenas o administrador pode realizar esta ação.');
  }
  return auth;
};

// Valida a resposta sem expor a resposta correta ao cliente.
export const validateAnswer = functions.https.onCall(async (data, context) => {
  requireAdmin(context.auth, context);
  const { questionId, answer } = data as { questionId: string; answer: string };

  if (!questionId || typeof answer === 'undefined') {
    throw new functions.https.HttpsError('invalid-argument', 'questionId e answer são obrigatórios.');
  }

  const ansSnap = await db.collection('answers').doc(questionId).get();
  if (!ansSnap.exists) {
    throw new functions.https.HttpsError('not-found', 'Resposta não encontrada.');
  }

  const correctAnswer = (ansSnap.data() as { correctAnswer?: string }).correctAnswer ?? '';
  const correct = String(correctAnswer).trim().toLowerCase() === String(answer).trim().toLowerCase();

  return { correct };
});

// Define o estado do cadeado.
export const setLockState = functions.https.onCall(async (data, context) => {
  requireAdmin(context.auth, context);
  const { state } = data as { state: 'locked' | 'unlocked' };

  if (state !== 'locked' && state !== 'unlocked') {
    throw new functions.https.HttpsError('invalid-argument', 'state inválido.');
  }

  await db.collection('meta').doc('config').set({
    lockState: state,
    lockUpdatedAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedBy: context.auth!.uid,
  }, { merge: true });

  return { ok: true, state };
});

// Cadastra uma pergunta (pergunta pública + resposta correta separada).
export const createQuestion = functions.https.onCall(async (data, context) => {
  requireAdmin(context.auth, context);
  const { question, options, correctAnswer, type, order } = data as {
    question: string; options?: string[]; correctAnswer: string; type: 'multiple' | 'text'; order: number;
  };

  const qRef = db.collection('questions').doc();
  const batch = db.batch();
  batch.set(qRef, {
    question,
    options: options ?? null,
    type,
    order,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedBy: context.auth!.uid,
  });
  batch.set(db.collection('answers').doc(qRef.id), {
    correctAnswer,
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  await batch.commit();
  return { id: qRef.id };
});

// Atualiza uma pergunta existente.
export const updateQuestion = functions.https.onCall(async (data, context) => {
  requireAdmin(context.auth, context);
  const { questionId, ...fields } = data as { questionId: string } & Partial<{
    question: string; options?: string[]; correctAnswer: string; type: 'multiple' | 'text'; order: number;
  }>;

  if (!questionId) {
    throw new functions.https.HttpsError('invalid-argument', 'questionId é obrigatório.');
  }

  const batch = db.batch();
  const qRef = db.collection('questions').doc(questionId);
  batch.set(qRef, {
    ...fields,
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedBy: context.auth!.uid,
  }, { merge: true });

  if ('correctAnswer' in fields && fields.correctAnswer !== undefined) {
    batch.set(db.collection('answers').doc(questionId), {
      correctAnswer: fields.correctAnswer,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
  }
  await batch.commit();
  return { ok: true };
});

// Remove uma pergunta e sua resposta.
export const deleteQuestion = functions.https.onCall(async (data, context) => {
  requireAdmin(context.auth, context);
  const { questionId } = data as { questionId: string };

  if (!questionId) {
    throw new functions.https.HttpsError('invalid-argument', 'questionId é obrigatório.');
  }

  const batch = db.batch();
  batch.delete(db.collection('questions').doc(questionId));
  batch.delete(db.collection('answers').doc(questionId));
  await batch.commit();
  return { ok: true };
});
