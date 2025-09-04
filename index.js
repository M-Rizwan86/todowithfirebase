import { addDoc, collection, db, getDocs, doc, deleteDoc, setDoc } from "./config.js";

let editingId = null;

window.saveToDo = async () => {
  let input = document.getElementById("todoInput");
  let todoText = input.value;

  if (!todoText.trim()) return;

  if (editingId) {
    await setDoc(doc(db, "todos", editingId),
      {
        title: todoText
      });
    editingId = null;
    document.getElementById("todoBtn").innerText = "Add"; 
  } else {
    await addDoc(collection(db, "todos"), {
      title: todoText
    });
  }
  input.value = "";
  getToDo();
};

async function getToDo() {
  let ul = document.getElementById("todoList");
  ul.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "todos"));
  querySnapshot.forEach((docSnap) => {
    let li = document.createElement("li");
    li.innerHTML = `
      <span class="item-text">${docSnap.data().title}</span>
      <button class='edit-btn' onclick="editToDo('${docSnap.id}', '${docSnap.data().title}')">Edit</button>
      <button class='delete-btn' onclick="deleteToDo('${docSnap.id}')">Delete</button>
    `;
    ul.appendChild(li);
  });
}

window.editToDo = (id, title) => {
  document.getElementById("todoInput").value = title;
  editingId = id;
  document.getElementById("todoBtn").innerText = "Update";
};

window.deleteToDo = async (id) => {
  await deleteDoc(doc(db, "todos", id));
  getToDo();
};

getToDo();
