document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('interactionForm');
    const tableBody = document.getElementById('tableBody');
    const submissionTable = document.getElementById('submissionTable');
    const noDataMsg = document.getElementById('noData');

    // Load existing data on start 
    displayData();

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Collect Data
        const entry = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            vehicle: document.getElementById('vehicle').value.trim(),
            complaint: document.getElementById('complaint').value.trim()
        };

        // Validation Logic 
        let isValid = true;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Name Validation
        if (!entry.name) {
            document.getElementById('nameError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('nameError').style.display = 'none';
        }

        // Email Validation
        if (!emailRegex.test(entry.email)) {
            document.getElementById('emailError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('emailError').style.display = 'none';
        }

        // Phone Validation (exactly 10 digits) 
        if (entry.phone.length !== 10 || isNaN(entry.phone)) {
            document.getElementById('phoneError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('phoneError').style.display = 'none';
        }

        if (isValid) {
            saveToStorage(entry);
            form.reset(); // 
            showSuccess();
            displayData();
        }
    });

    function saveToStorage(entry) {
        let submissions = JSON.parse(localStorage.getItem('submissions')) || [];
        submissions.push(entry);
        localStorage.setItem('submissions', JSON.stringify(submissions)); // 
    }

    function displayData() {
        const submissions = JSON.parse(localStorage.getItem('submissions')) || [];
        
        if (submissions.length > 0) {
            noDataMsg.classList.add('d-none');
            submissionTable.classList.remove('d-none');
            tableBody.innerHTML = submissions.map(item => `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.phone}</td>
                    <td>${item.email}</td>
                    <td>${item.vehicle}</td>
                    <td>${item.complaint}</td>
                </tr>
            `).join(''); // [cite: 11, 15]
        } else {
            noDataMsg.classList.remove('d-none'); // 
            submissionTable.classList.add('d-none');
        }
    }

    function showSuccess() {
        const msg = document.getElementById('successMsg');
        msg.classList.remove('d-none');
        setTimeout(() => msg.classList.add('d-none'), 3000); // 
    }
});