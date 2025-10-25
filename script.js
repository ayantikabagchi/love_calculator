document.getElementById('calcBtn').addEventListener('click', calculateLove);

function calculateLove() {
  const name1 = document.getElementById('name1').value.trim();
  const name2 = document.getElementById('name2').value.trim();
  const result = document.getElementById('result');

  if (name1 === '' || name2 === '') {
    result.style.opacity = 1;
    result.innerHTML = "Please enter both names 💔";
    return;
  }

  // Generate consistent love percentage
  const combined = name1.toLowerCase() + name2.toLowerCase();
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash += combined.charCodeAt(i);
  }
  const loveScore = (hash % 100) + 1;

  // Message based on score
  let message = '';
  if (loveScore > 90) message = "A match made in heaven💍";
  else if (loveScore > 70) message = "You two are perfect together ";
  else if (loveScore > 50) message = "There's definitely some spark ✨";
  else if (loveScore > 30) message = "Could work out with effort 💫";
  else message = "Maybe just friends 😅";

  result.style.opacity = 1;
  result.innerHTML = `${name1} ❤️ ${name2} = <br><strong>${loveScore}%</strong><br>${message}`;
}
