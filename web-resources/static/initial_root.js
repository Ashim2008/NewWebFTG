// Modern Friendly Telegram JavaScript
// Setup and authorization management

let currentStep = 1;
let maxCompletedStep = 0;

function setApi(elem) {
  'use strict';
  const apiId = document.getElementById("api_id").value;
  const apiHash = elem.value;
  
  if (!apiId || !apiHash) {
    showNotification("Please fill in all API fields", "error");
    return;
  }
  
  if (!/^\d+$/.test(apiId)) {
    showNotification("API ID must contain only numbers", "error");
    return;
  }
  
  if (!/^[0-9a-f]{32}$/i.test(apiHash)) {
    showNotification("API Hash must be a 32-character hexadecimal string", "error");
    return;
  }
  
  // Try new JSON format, with fallback to old format if it doesn't work
  fetch("/setApi", {
    method: "PUT", 
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      api_id: apiId,
      api_hash: apiHash
    }),
    credentials: "include"
  })
  .then(function(response) {
    // If JSON is not supported (415) or invalid format (400), try old format
    if (!response.ok && (response.status === 415 || response.status === 400)) {
      return fetch("/setApi", {
        method: "PUT", 
        body: apiHash + apiId, 
        credentials: "include"
      });
    }
    return response;
  })
  .catch(() => {
    // Fallback to old format on network errors
    return fetch("/setApi", {
      method: "PUT", 
      body: apiHash + apiId, 
      credentials: "include"
    });
  })
  .then(function(response) {
    if (!response.ok) {
      console.log(response);
      showNotification("Error saving API settings", "error");
    } else {
      showNotification("API settings saved", "success");
      markStepCompleted(1);
      moveToStep(2);
    }
  })
  .catch(function(error) {
    console.log(error);
    showNotification("Connection error while saving API", "error");
  });
}

function markStepCompleted(stepNumber) {
  const step = document.querySelector(`[data-step="${stepNumber}"]`);
  if (step) {
    step.classList.add('completed');
    step.classList.remove('active');
  }
  maxCompletedStep = Math.max(maxCompletedStep, stepNumber);
}

function moveToStep(stepNumber) {
  // Remove active class from all steps
  document.querySelectorAll('.step').forEach(step => {
    step.classList.remove('active');
  });
  
  // Add active class to current step
  const targetStep = document.querySelector(`[data-step="${stepNumber}"]`);
  if (targetStep) {
    targetStep.classList.add('active');
  }
  
  // Control section visibility
  document.querySelectorAll('.setup-section').forEach(section => {
    section.style.display = 'none';
  });
  
  const targetSection = document.getElementById(`step-${stepNumber}`);
  if (targetSection) {
    targetSection.style.display = 'block';
  }
  
  currentStep = stepNumber;
}

// Initialization on page load
document.addEventListener('DOMContentLoaded', function() {
  // Show only the first step
  moveToStep(1);
});







function sendCode(elem) {
  'use strict';
  const phoneValue = elem.value.trim();
  
  if (!phoneValue) {
    showNotification("Please enter a phone number", "error");
    return;
  }
  
  if (!/^\+[0-9]{6,}$/.test(phoneValue)) {
    document.getElementById("phone-error").classList.remove("hidden");
    showNotification("Invalid phone number format", "error");
    return;
  }
  
  document.getElementById("phone-error").classList.add("hidden");
  
  // Show loading on button
  const button = elem.parentElement.querySelector('.btn');
  const originalText = button.innerHTML;
  button.innerHTML = '<div class="spinner"></div> Sending...';
  button.disabled = true;
  
  fetch("/sendTgCode", {
    method: "POST", 
    body: phoneValue, 
    credentials: "include"
  })
  .then(function(response) {
    button.innerHTML = originalText;
    button.disabled = false;
    
    if (!response.ok) {
      console.log(response);
      showNotification("Error sending code", "error");
    } else {
      showNotification("Code sent via Telegram", "success");
      showCodeModal();
    }
  })
  .catch(function(error) {
    console.log(error);
    button.innerHTML = originalText;
    button.disabled = false;
    showNotification("Connection error while sending code", "error");
  });
}

function showCodeModal() {
  document.getElementById("code-modal").classList.remove("hidden");
  document.getElementById("verification_code").focus();
}

function cancelCodeInput() {
  'use strict';
  document.getElementById("code-modal").classList.add("hidden");
  document.getElementById("verification_code").value = "";
}

function showPasswordModal() {
  'use strict';
  document.getElementById("code-modal").classList.add("hidden");
  document.getElementById("password-modal").classList.remove("hidden");
  document.getElementById("tfa_password").focus();
}

function cancelPasswordInput() {
  'use strict';
  document.getElementById("password-modal").classList.add("hidden");
  document.getElementById("tfa_password").value = "";
}

function handleCodeInput() {
  'use strict';
  const codeElem = document.getElementById("verification_code");
  const code = codeElem.value;
  const phone = document.getElementById("phone").value;
  
  // Limit code length
  if (code.length > 5) {
    codeElem.value = code.substring(0, 5);
    return;
  }
  
  // Automatically submit when 5 digits are entered
  if (code.length === 5) {
    submitCode();
  }
}

function submitCode() {
  const code = document.getElementById("verification_code").value;
  const phone = document.getElementById("phone").value;
  const password = document.getElementById("tfa_password").value || "";
  
  if (!code || code.length !== 5) {
    showNotification("Please enter a 5-digit code", "error");
    return;
  }
  
  fetch("/tgCode", {
    method: "POST", 
    body: code + "\n" + phone + "\n" + password, 
    credentials: "include"
  })
  .then(function(response) {
    if (!response.ok) {
      console.log(response);
      if (response.status === 403) {
        showNotification("Invalid code", "error");
      } else if (response.status === 401) {
        // 2FA required
        showPasswordModal();
      } else if (response.status === 404) {
        // Code expired
        cancelCodeInput();
        cancelPasswordInput();
        showNotification("Code expired, request a new one", "warning");
      } else {
        showNotification("Server error", "error");
      }
    } else {
      response.text()
      .then(function(secret) {
        document.cookie = "secret=" + secret;
        cancelCodeInput();
        cancelPasswordInput();
        showNotification("Authorization successful!", "success");
        markStepCompleted(2);
        moveToStep(3);
      });
    }
  })
  .catch(function(error) {
    console.log(error);
    showNotification("Connection error", "error");
  });
}

function submitPassword() {
  'use strict';
  const password = document.getElementById("tfa_password").value;
  
  if (!password) {
    showNotification("Please enter password", "error");
    return;
  }
  
  // Set password and try sending code again
  submitCode();
}

function finishSetup() {
  'use strict';
  
  // Show spinner
  document.getElementById("setup-spinner").classList.remove("hidden");
  const button = document.querySelector('button[onclick="finishSetup();"]');
  button.disabled = true;
  
  fetch("/finishLogin", {
    method: "POST", 
    body: "", // Without Heroku token
    credentials: "include"
  })
  .then(function(response) {
    if (!response.ok) {
      document.getElementById("setup-spinner").classList.add("hidden");
      button.disabled = false;
      showNotification("Error completing setup", "error");
    } else {
      showNotification("Setup complete! Reloading...", "success");
      markStepCompleted(3);
      setTimeout(() => {
        window.location.reload(true);
      }, 1500);
    }
  })
  .catch(function(error) {
    console.log(error);
    document.getElementById("setup-spinner").classList.add("hidden");
    button.disabled = false;
    showNotification("Connection error during completion", "error");
  });
}
