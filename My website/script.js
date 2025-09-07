// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBM8aZwg1BnrAWxxwQNsd78DiN0kqEG1CI",
  authDomain: "adminpanel-736c4.firebaseapp.com",
  projectId: "adminpanel-736c4",
  storageBucket: "adminpanel-736c4.firebasestorage.app",
  messagingSenderId: "640671159547",
  appId: "1:640671159547:web:a7a522b2794ffc7a674c5e",
  measurementId: "G-5RH3ZXF0CK"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Send OTP
document.getElementById('sendOtpBtn').addEventListener('click', () => {
  const mobile = document.getElementById('regMobile').value;
  const phoneNumber = `+91${mobile.replace(/\s/g, '')}`;
  const appVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container');
  auth.signInWithPhoneNumber(phoneNumber, appVerifier)
    .then(confirmationResult => {
      window.confirmationResult = confirmationResult;
      alert("OTP sent!");
    })
    .catch(error => alert(`OTP error: ${error.message}`));
});

// Register
document.getElementById('registerForm').addEventListener('submit', e => {
  e.preventDefault();
  const username = document.getElementById('regUsername').value;
  const password = document.getElementById('regPassword').value;
  const mobile = document.getElementById('regMobile').value;
  const otp = document.getElementById('otpCode').value;

  window.confirmationResult.confirm(otp)
    .then(result => {
      const uid = result.user.uid;
      auth.createUserWithEmailAndPassword(`${username}@portal.com`, password)
        .then(() => {
          db.collection('users').doc(uid).set({
            username,
            mobile,
            role: 'user',
            isOnline: true
          });
          window.location.href = 'user.html';
        });
    })
    .catch(error => alert(`OTP failed: ${error.message}`));
});

// Login
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;

  auth.signInWithEmailAndPassword(`${username}@portal.com`, password)
    .then(userCredential => {
      const uid = userCredential.user.uid;
      db.collection('users').doc(uid).get().then(doc => {
        const role = doc.data().role;
        if (role === 'admin') {
          window.location.href = 'admin.html';
        } else {
          window.location.href = 'user.html';
        }
      });
    })
    .catch(error => alert(`Login failed: ${error.message}`));
});
