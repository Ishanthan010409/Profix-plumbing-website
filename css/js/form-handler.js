// Form Submission
document.getElementById('estimateForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! A ProFix representative will call you within 15 minutes.');
    this.reset();
});