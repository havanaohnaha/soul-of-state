const supabase = require('../supabaseClient');

exports.getCart = async (req, res) => {
  const { user_id } = req.params;
  const { data, error } = await supabase.from('cart_items').select('*').eq('user_id', user_id);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};

exports.addToCart = async (req, res) => {
  const { user_id, product_id, quantity } = req.body;
  const { data, error } = await supabase.from('cart_items').insert([{ user_id, product_id, quantity }]);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};

exports.updateCartItem = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  const { data, error } = await supabase.from('cart_items').update({ quantity }).eq('id', id);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};

exports.removeCartItem = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('cart_items').delete().eq('id', id);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};