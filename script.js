// ============ LOGIN PAGE FUNCTIONS ============
function checkLogin() {

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  // Clear previous error messages
  clearErrors();

  let isValid = true;


  if (!email) {
    showError("email", "Email is required");
    isValid = false;
  } else if (!isValidEmail(email)) {
    showError("email", "Please enter a valid email address");
    isValid = false;
  }

  if (!password) {
    showError("password", "Password is required");
    isValid = false;
  } else if (password.length < 6) {
    showError("password", "Password must be at least 6 characters");
    isValid = false;
  }

  // If validation passes, check credentials
  if (isValid) {
    if (validateCredentials(email, password)) {
      // Get user name for success page
      let users = JSON.parse(localStorage.getItem("registeredUsers"));
      let user = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );

      // Store logged in user info
      localStorage.setItem("loggedInUser", email);
      window.location.href = `./loginsuccess-pge.html?name=${user.name}`;
    } else {
      showError("password", "Invalid email or password. Please try again.");
    }
  }

  return false; // Prevent form submission
}

function validateCredentials(email, password) {

  let storedUsers = localStorage.getItem("registeredUsers");

  if (!storedUsers) {
    return false; // No users registered
  }

  let users = JSON.parse(storedUsers);

  // Find user with matching email and password
  let user = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  return user !== undefined;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  field.classList.add("is-invalid");

  // Create or update error message
  let errorDiv = document.getElementById(fieldId + "Error");
  if (!errorDiv) {
    errorDiv = document.createElement("div");
    errorDiv.id = fieldId + "Error";
    errorDiv.className = "invalid-feedback";
    field.parentNode.appendChild(errorDiv);
  }
  errorDiv.textContent = message;
}

function clearErrors() {
  // Remove error classes and messages
  const fields = ["email", "password", "fullname", "confirmpassword"];
  fields.forEach((fieldId) => {
    const field = document.getElementById(fieldId);
    if (field) {
      field.classList.remove("is-invalid");

      const errorDiv = document.getElementById(fieldId + "Error");
      if (errorDiv) {
        errorDiv.remove();
      }
    }
  });
}

// Clear errors when user starts typing
function clearFieldError(fieldId) {
  const field = document.getElementById(fieldId);
  if (field) {
    field.classList.remove("is-invalid");

    const errorDiv = document.getElementById(fieldId + "Error");
    if (errorDiv) {
      errorDiv.remove();
    }
  }
}

// ============ LOGIN SUCCESS PAGE FUNCTIONS ============
function displayUserEmail() {

  const loggedInEmail = localStorage.getItem("loggedInUser");

  const urlParams = new URLSearchParams(window.location.search);
  const nameFromURL = urlParams.get("name");

  const userEmailElement = document.getElementById("userEmail");

  if (userEmailElement) {
    if (loggedInEmail) {
      userEmailElement.textContent = loggedInEmail;
    } else if (nameFromURL) {
      userEmailElement.textContent = nameFromURL;
    }
  }
}

// ============ REGISTRATION PAGE FUNCTIONS ============
function checkRegistration() {
  // Get form values
  let fullname = document.getElementById("fullname").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let confirmPassword = document.getElementById("confirmpassword").value.trim();

  // Clear previous error messages
  clearErrors();

  let isValid = true;


  if (!fullname) {
    showError("fullname", "Full name is required");
    isValid = false;
  }


  if (!email) {
    showError("email", "Email is required");
    isValid = false;
  } else if (!isValidEmail(email)) {
    showError("email", "Please enter a valid email address");
    isValid = false;
  } else if (isEmailAlreadyRegistered(email)) {
    showError("email", "This email is already registered. Please login.");
    isValid = false;
  }

  if (!password) {
    showError("password", "Password is required");
    isValid = false;
  } else if (password.length < 6) {
    showError("password", "Password must be at least 6 characters");
    isValid = false;
  }


  if (!confirmPassword) {
    showError("confirmpassword", "Please confirm your password");
    isValid = false;
  } else if (password !== confirmPassword) {
    showError("confirmpassword", "Passwords do not match");
    isValid = false;
  }

  // If validation passes, save user and redirect
  if (isValid) {
    // Save user to localStorage
    saveUserToStorage(fullname, email, password);
    window.location.href = `./registrationsuccess.html?name=${fullname}`;
  }

  return false; // Prevent form submission
}

function isEmailAlreadyRegistered(email) {
  // Get existing users from localStorage
  let existingUsers = localStorage.getItem("registeredUsers");
  if (!existingUsers) {
    return false;
  }

  let users = JSON.parse(existingUsers);

  // Check if email already exists (case-insensitive)
  return users.some((user) => user.email.toLowerCase() === email.toLowerCase());
}

function saveUserToStorage(fullname, email, password) {

  let existingUsers = localStorage.getItem("registeredUsers");
  let users = existingUsers ? JSON.parse(existingUsers) : [];

  // Create new user object
  let newUser = {
    id: Date.now(), // Simple ID generation
    name: fullname,
    email: email,
    password: password,
    registeredDate: new Date().toLocaleDateString(),
  };
  users.push(newUser);

  localStorage.setItem("registeredUsers", JSON.stringify(users));
  console.log("User saved to localStorage:", newUser);
}

// ============ REGISTRATION SUCCESS PAGE FUNCTIONS ============
function getNameFromURL() {
  const urlParams = new URLSearchParams(window.location.search);
  const name = urlParams.get("name");

  const thankYouElement = document.getElementById("thankYouMessage");

  if (thankYouElement && name) {
    thankYouElement.innerHTML = `Thank you for your registration, ${name}!`;
  }
}

// ============ LOGOUT FUNCTION ============
function logout() {
  localStorage.removeItem("loggedInUser");

  // Redirect to welcome page
  window.location.href = "welcome-page.html";
}


// ============ MANAGE USERS PAGE FUNCTIONS ============
function getRegisteredUsers() {
  let storedUsers = localStorage.getItem("registeredUsers");
  return storedUsers ? JSON.parse(storedUsers) : [];
}

function editUser(index) {
  window.location.href = `edituser.html?id=${index}`;
}

function deleteUser(index) {
  window.location.href = `deleteuser.html?id=${index}`;
}

function displayUsers() {
  let registeredUsers = getRegisteredUsers();

  if (registeredUsers.length === 0) {
    document.getElementById("userTable").innerHTML = `
                    <div class="text-center empty-state">
                        <h5>No registered users found</h5>
                        <p>Users will appear here after registration</p>
                    </div>
                `;
    return;
  }

  let html = `
                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email ID</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
            `;

  registeredUsers.forEach((user, index) => {
    html += `
                    <tr>
                        <td><strong>${user.name}</strong></td>
                        <td>${user.email}</td>
                        <td>
                            <button class="btn btn-action btn-edit me-2" onclick="editUser(${index})">
                                Edit
                            </button>
                            <button class="btn btn-action btn-delete" onclick="deleteUser(${index})">
                              Delete
                            </button>
                        </td>
                    </tr>
                `;
  });

  html += `
                        </tbody>
                    </table>
                </div>
            `;

  document.getElementById("userTable").innerHTML = html;
}

// ...existing code...

// ============ MANAGE DOCUMENTS PAGE FUNCTIONS ============
function uploadDocument() {
    const label = document.getElementById("documentLabel").value.trim();
    const fileInput = document.getElementById("documentFile");
    const file = fileInput.files[0];

    if (!label || !file) {
        alert("Please provide both label and file");
        return false;
    }

    // Get existing documents
    let documents = JSON.parse(localStorage.getItem("documents")) || [];

    // Create document object
    const newDocument = {
        id: Date.now(),
        label: label,
        fileName: file.name,
        fileSize: (file.size / 1024).toFixed(2) + " KB",
        fileType: file.type || "Unknown",
        uploadDate: new Date().toLocaleDateString()
    };

    // Add to array
    documents.push(newDocument);

    // Save to localStorage
    localStorage.setItem("documents", JSON.stringify(documents));

    // Clear form
    document.getElementById("uploadForm").reset();

    // Refresh display
    displayDocuments();

    alert("Document uploaded successfully!");
    return false;
}

function displayDocuments() {
    let documents = JSON.parse(localStorage.getItem("documents")) || [];

    if (documents.length === 0) {
        document.getElementById("documentTable").innerHTML = `
            <div class="empty-state">
                <h5>No documents uploaded yet</h5>
                <p>Upload your first document using the form above</p>
            </div>
        `;
        return;
    }

    let html = `
        <div class="table-responsive">
            <table class="table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Label</th>
                        <th>File Name</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
    `;

    documents.forEach((doc, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${doc.label}</strong></td>
                <td>${doc.fileName}</td>
                <td>
                    <button class="btn btn-action btn-edit me-2" onclick="editDocument(${index})">
                        Edit
                    </button>
                    <button class="btn btn-action btn-delete" onclick="deleteDocument(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    html += `
                </tbody>
            </table>
        </div>
    `;

    document.getElementById("documentTable").innerHTML = html;
}

// UPDATED: Redirect to edit page
function editDocument(index) {
    window.location.href = `editdocument.html?id=${index}`;
}

// NEW: Load document data on edit page
function loadDocumentForEdit() {
    const urlParams = new URLSearchParams(window.location.search);
    const docId = urlParams.get('id');
    
    if (docId === null) {
        alert('No document ID provided');
        window.location.href = 'managedocument.html';
        return;
    }

    const docIndex = parseInt(docId);
    const documents = JSON.parse(localStorage.getItem("documents")) || [];
    
    if (docIndex >= documents.length || docIndex < 0) {
        alert('Document not found');
        window.location.href = 'managedocument.html';
        return;
    }

    // Store current index globally
    window.currentDocumentIndex = docIndex;
    
    // Get document data
    const doc = documents[docIndex];
    
    // Fill form with current data
    document.getElementById('editLabel').value = doc.label;
    document.getElementById('currentFileName').textContent = doc.fileName;
    
    // Show the modal
    const modal = new bootstrap.Modal(document.getElementById('editModal'));
    modal.show();
}

// NEW: Save edited document
function saveEditDocument() {
    const newLabel = document.getElementById('editLabel').value.trim();
    const fileInput = document.getElementById('editFile');
    const newFile = fileInput.files[0];
    
    if (!newLabel) {
        alert('Please provide a file description');
        return;
    }
    
    // Get documents from localStorage
    let documents = JSON.parse(localStorage.getItem("documents")) || [];
    const docIndex = window.currentDocumentIndex;
    
    // Update label
    documents[docIndex].label = newLabel;
    
    // Update file info if new file is selected
    if (newFile) {
        documents[docIndex].fileName = newFile.name;
        documents[docIndex].fileSize = (newFile.size / 1024).toFixed(2) + " KB";
        documents[docIndex].fileType = newFile.type || "Unknown";
        documents[docIndex].uploadDate = new Date().toLocaleDateString();
    }
    
    // Save back to localStorage
    localStorage.setItem("documents", JSON.stringify(documents));
    
    alert('Document updated successfully!');
    window.location.href = 'managedocument.html';
}

// NEW: Cancel edit and go back
function cancelEdit() {
    window.location.href = 'managedocument.html';
}

function deleteDocument(index) {
    const documents = JSON.parse(localStorage.getItem("documents")) || [];
    const doc = documents[index];

    if (confirm(`Are you sure you want to delete "${doc.label}"?`)) {
        documents.splice(index, 1);
        localStorage.setItem("documents", JSON.stringify(documents));
        displayDocuments();
        alert("Document deleted successfully!");
    }
}

function cancelUpload() {
    // Clear the form
    document.getElementById("uploadForm").reset();
}

// UPDATED: Redirect to delete page
function deleteDocument(index) {
    window.location.href = `deletedocument.html?id=${index}`;
}

// NEW: Load document data on delete page
function loadDocumentForDelete() {
    const urlParams = new URLSearchParams(window.location.search);
    const docId = urlParams.get('id');
    
    if (docId === null) {
        alert('No document ID provided');
        window.location.href = 'managedocument.html';
        return;
    }

    const docIndex = parseInt(docId);
    const documents = JSON.parse(localStorage.getItem("documents")) || [];
    
    if (docIndex >= documents.length || docIndex < 0) {
        alert('Document not found');
        window.location.href = 'managedocument.html';
        return;
    }

    // Store current index globally
    window.currentDocumentIndex = docIndex;
    
    // Get document data
    const doc = documents[docIndex];
    
    // Fill modal with document info
    document.getElementById('deleteDocLabel').textContent = doc.label;
    document.getElementById('deleteDocFileName').textContent = doc.fileName;
    
    // Show the modal
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
}

// NEW: Confirm and delete document
function confirmDeleteDocument() {
    // Get documents from localStorage
    let documents = JSON.parse(localStorage.getItem("documents")) || [];
    const docIndex = window.currentDocumentIndex;
    
    // Remove the document
    documents.splice(docIndex, 1);
    
    // Save back to localStorage
    localStorage.setItem("documents", JSON.stringify(documents));
    
    alert('Document deleted successfully!');
    window.location.href = 'managedocument.html';
}

// NEW: Cancel delete and go back
function cancelDeleteDocument() {
    window.location.href = 'managedocument.html';
}

// ============ GROUP CHAT FUNCTIONS ============
function checkUserLoggedIn() {
    const loggedInEmail = localStorage.getItem('loggedInUser');
    
    if (!loggedInEmail) {
        alert('Please login first!');
        window.location.href = 'login-page.html';
        return;
    }
    
    // Get user name from registered users
    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    const currentUser = users.find(u => u.email === loggedInEmail);
    
    if (currentUser) {
        document.getElementById('currentUserName').textContent = currentUser.name;
        // Store current user name globally for easy access
        window.currentUserName = currentUser.name;
        window.currentUserEmail = loggedInEmail;
    } else {
        document.getElementById('currentUserName').textContent = loggedInEmail;
        window.currentUserName = loggedInEmail;
        window.currentUserEmail = loggedInEmail;
    }
}

function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const messageText = messageInput.value.trim();
    
    if (!messageText) {
        alert('Please enter a message');
        return false;
    }
    
    // Get existing messages
    let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];
    
    // Create new message object
    const newMessage = {
        id: Date.now(),
        username: window.currentUserName,
        email: window.currentUserEmail,
        message: messageText,
        timestamp: new Date().toLocaleString(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    // Add to messages array
    messages.push(newMessage);
    
    // Save to localStorage
    localStorage.setItem("chatMessages", JSON.stringify(messages));
    
    // Clear input
    messageInput.value = '';
    
    // Refresh display
    displayChatMessages();
    
    // Scroll to bottom
    scrollToBottom();
    
    return false;
}

function displayChatMessages() {
    const messages = JSON.parse(localStorage.getItem("chatMessages")) || [];
    const chatMessagesDiv = document.getElementById('chatMessages');
    
    if (messages.length === 0) {
        chatMessagesDiv.innerHTML = `
            <div class="no-messages">
                <h5>No messages yet</h5>
                <p>Be the first to send a message!</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    
    messages.forEach(msg => {
        // Check if message is from current user
        const isOwnMessage = msg.email === window.currentUserEmail;
        const messageClass = isOwnMessage ? 'message own' : 'message';
        
        html += `
            <div class="${messageClass}">
                <div class="message-bubble">
                    <div class="message-header">
                        <span class="username">${msg.username}</span>
                        <span class="timestamp">${msg.time}</span>
                    </div>
                    <div class="message-text">${escapeHtml(msg.message)}</div>
                </div>
            </div>
        `;
    });
    
    chatMessagesDiv.innerHTML = html;
    scrollToBottom();
}

function scrollToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============ EDIT USER PAGE FUNCTIONS ============
function getUserIdFromURL() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get("id");
}

function loadUserData() {
  const userId = getUserIdFromURL();

  if (userId === null) {
    alert("No user ID provided");
    window.location.href = "manageusers.html";
    return;
  }

  window.currentUserIndex = parseInt(userId);

  // Get users from localStorage
  const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

  if (window.currentUserIndex >= users.length || window.currentUserIndex < 0) {
    alert("User not found");
    window.location.href = "manageusers.html";
    return;
  }

  // Fill the form with current user data
  const user = users[window.currentUserIndex];
  document.getElementById("fullName").value = user.name;
  document.getElementById("emailId").value = user.email;
}

function saveUserData(event) {
  event.preventDefault();

  const newName = document.getElementById("fullName").value.trim();
  const newEmail = document.getElementById("emailId").value.trim();

  if (!newName || !newEmail) {
    alert("Please fill in all fields");
    return;
  }

  // Get users from localStorage
  let users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

  // Update the user data
  users[window.currentUserIndex].name = newName;
  users[window.currentUserIndex].email = newEmail;

  // Save back to localStorage
  localStorage.setItem("registeredUsers", JSON.stringify(users));

  alert("User updated successfully!");
  window.location.href = "manageusers.html";
}

// ============ DELETE USER PAGE FUNCTIONS ============
function loadUserDataForDelete() {
  const userId = getUserIdFromURL();

  if (userId === null) {
    alert("No user ID provided");
    window.location.href = "manageusers.html";
    return;
  }

  window.currentUserIndex = parseInt(userId);

  // Get users from localStorage
  const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

  if (window.currentUserIndex >= users.length || window.currentUserIndex < 0) {
    alert("User not found");
    window.location.href = "manageusers.html";
    return;
  }

  // Set current user data
  window.currentUser = users[window.currentUserIndex];

  // Fill modal with user data
  document.getElementById("userName").textContent = window.currentUser.name;
  document.getElementById("userEmail").textContent = window.currentUser.email;

  // Show the modal
  const modal = new bootstrap.Modal(document.getElementById("deleteModal"));
  modal.show();
}

function cancelDelete() {
  window.location.href = "manageusers.html";
}

function confirmDelete() {
  // Get users from localStorage
  let users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

  // Remove the user at the specified index
  users.splice(window.currentUserIndex, 1);

  // Save updated array back to localStorage
  localStorage.setItem("registeredUsers", JSON.stringify(users));

  // Show success message and redirect
  alert("User deleted successfully!");
  window.location.href = "manageusers.html";
}

