import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

export default async function handler(req, res) {

  if(req.method !== 'POST') {
    return res.status(405).json({
      error: 'Method not allowed'
    })
  }

  try {

    const { productName, quantity } = req.body

    const { data: product } = await supabase
      .from('products')
      .select('*')
      .eq('name', productName)
      .single()

    if(!product) {
      return res.status(404).json({
        error: 'Product not found'
      })
    }

    if(product.quantity < quantity) {
      return res.status(400).json({
        error: 'Insufficient stock'
      })
    }

    const newQuantity = product.quantity - quantity

    await supabase
      .from('products')
      .update({ quantity: newQuantity })
      .eq('id', product.id)

    await supabase
      .from('sales')
      .insert({
        total_amount: product.selling_price * quantity,
        payment_method: 'cash'
      })

    return res.status(200).json({
      message: 'Sale completed successfully'
    })

  } catch(error) {

    return res.status(500).json({
      error: error.message
    })
  }
}