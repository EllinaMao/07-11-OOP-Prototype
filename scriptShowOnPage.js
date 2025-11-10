

function WriteInDocument(text, context) {
  const messagebox = document.getElementById(text);
  if (messagebox) {
    messagebox.innerHTML += context + '<br>';

  } else {
    console.error(`Не удалось найти элемент с ID: ${text}`);
  }}