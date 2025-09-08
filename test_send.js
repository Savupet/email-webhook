const axios = require('axios');

axios.post('http://localhost:8000/send-summary', {
    summary: "Test AI call summary: client called about vaccines."
})
.then(res => console.log(res.data))
.catch(err => console.error(err.response ? err.response.data : err));
