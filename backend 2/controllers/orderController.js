const supabase = require('../supabaseClient');

exports.createOrder = async (req, res) => {
  const { user_id, items, total_price } = req.body;
  const { data, error } = await supabase.from('orders').insert([{ user_id, items, total_price }]);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};

exports.getOrders = async (req, res) => {
  const { user_id } = req.params;
  const { data, error } = await supabase.from('orders').select('*').eq('user_id', user_id);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};