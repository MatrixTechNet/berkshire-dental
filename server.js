const express = require('express');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

app.post('/api/book', async (req, res) => {
  const { patient_name, phone_number, service, preferred_date, notes } = req.body;

  const { data, error } = await supabase
    .from('appointments')
    .insert([{ patient_name, phone_number, service, preferred_date, notes }]);

  if (error) {
    console.log(error);

    return res.status(400).json({ success: false, message: error.message });
  }

  res.json({ success: true, message: 'Appointment booked!' });
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

module.exports = app;
