// Firebase config
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.25.0/firebase-app.js";
import { getDatabase, ref, get, child, query, orderByChild, limitToLast } from "https://www.gstatic.com/firebasejs/9.25.0/firebase-database.js";

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBd1OXqGKpHWd_v02gItMuiYulO9z2KJV8",
  authDomain: "it-quiz-project.firebaseapp.com",
  databaseURL: "https://it-quiz-project-default-rtdb.firebaseio.com",
  projectId: "it-quiz-project",
  storageBucket: "it-quiz-project.appspot.com",
  messagingSenderId: "672757014408",
  appId: "1:672757014408:web:8e10db8ffc484971ca243d",
  measurementId: "G-51X7G85LGP"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Fetch scores
async function fetchScores() {
  const scoresRef = ref(db, 'scores');
  const snapshot = await get(query(scoresRef, orderByChild('score')));
  const leaderboard = document.getElementById('leaderboard');
  leaderboard.innerHTML = "";

  if(snapshot.exists()){
    const scores = Object.values(snapshot.val());
    // Sort descending by score
    scores.sort((a,b) => b.score - a.score);

    scores.forEach((s, i) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${i+1}</td>
        <td>${s.initials}</td>
        <td>${s.score}</td>
        <td>${s.difficulty}</td>
        <td>${new Date(s.date).toLocaleString()}</td>
      `;
      leaderboard.appendChild(row);
    });
  }
}

// Refresh every 5 seconds
fetchScores();
setInterval(fetchScores, 5000);
