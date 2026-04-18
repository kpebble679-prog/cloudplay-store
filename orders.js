const router = require("express").Router();
const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

router.post("/checkout", async (req,res)=>{
  const {game} = req.body;

  const session = await stripe.checkout.sessions.create({
    payment_method_types:["card"],
    line_items:[{
      price_data:{
        currency:"usd",
        product_data:{name:game.title},
        unit_amount:game.price*100
      },
      quantity:1
    }],
    mode:"payment",
    success_url:"https://your-vercel-site.vercel.app/success",
    cancel_url:"https://your-vercel-site.vercel.app/cancel"
  });

  res.json({url:session.url});
});

module.exports = router;
