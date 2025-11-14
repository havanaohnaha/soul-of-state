const supabase = require('../supabaseClient');

exports.getAllProducts = async (req, res) => {
  const { data, error } = await supabase.from('products').select('*');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
};

exports.getProduct = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
  if (error) return res.status(404).json({ error: error.message });
  res.json(data);
};

exports.createProduct = async (req, res) => {
  const { name, description, price, image_url } = req.body;
  const { data, error } = await supabase.from('products').insert([{ name, description, price, image_url }]);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};

exports.updateProduct = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const { data, error } = await supabase.from('products').update(updates).eq('id', id);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('products').delete().eq('id', id);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};