"use client";
import { motion } from "framer-motion";
import { ShoppingCart, Leaf, Layers } from "lucide-react";

interface FruitItem {
  id: string;
  name: string;
  tamil: string;
  price: string;
  parcel?: string;
  description: string;
  color: string;
  image: string;
}

const products: FruitItem[] = [
  {
    id: "papaya-plate",
    name: "Papaya Plate",
    tamil: "பப்பாளி தட்டு",
    price: "₹ 20",
    parcel: "Parcel ₹ 30 / ₹ 40",
    description: "Daily fresh-cut farm papaya, chilled and ready to serve.",
    color: "from-brand-orange to-amber-500",
    image: "🍈",
  },
  {
    id: "mixed-box",
    name: "Mixed Fruit Box",
    tamil: "கலப்பு பழக் கூடை",
    price: "₹ 50",
    parcel: "Parcel ₹ 60",
    description: "Assorted seasonal tropical fruits in a convenient box.",
    color: "from-brand-green to-emerald-500",
    image: "🥝",
  },
];

const wholesale: FruitItem[] = [
  { id: "w-papaya", name: "Papaya", tamil: "பப்பாளி", price: "₹ 50/kg", description: "Farm direct wholesale rates.", color: "from-orange-500 to-red-500", image: "📦" },
  { id: "w-watermelon", name: "Watermelon", tamil: "தர்பூசணி", price: "₹ 30/kg", description: "Sweet and juicy bulk supply.", color: "from-red-500 to-pink-500", image: "🍉" },
  { id: "w-pineapple", name: "Pineapple", tamil: "அன்னாசி", price: "₹ 80/kg", description: "Premium pineapple wholesale.", color: "from-yellow-500 to-orange-400", image: "🍍" },
];

export default function Products() {
  return (
    <div className="w-full h-full flex flex-col justify-center px-6 relative overflow-hidden bg-brand-dark">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-orange/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-green/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-12">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-brand-orange font-bold tracking-[0.3em] uppercase text-xs mb-4"
          >
            Our Menu
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-5xl md:text-6xl text-white"
          >
            Fresh <span className="gradient-text-premium">Offerings</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Main Products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {products.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group glass-card rounded-[2.5rem] p-8 flex flex-col gap-6"
              >
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${p.color} flex items-center justify-center text-4xl shadow-lg shadow-black/40 group-hover:scale-110 transition-transform`}>
                  {p.image}
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl text-white mb-1">{p.name}</h3>
                  <p className="text-brand-green/80 text-sm font-medium mb-3">{p.tamil}</p>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">{p.description}</p>
                  
                  <div className="flex flex-col gap-2">
                    <span className="font-display font-black text-3xl text-white">{p.price}</span>
                    {p.parcel && <span className="text-brand-orange text-xs font-bold uppercase tracking-wider">{p.parcel}</span>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Wholesale Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-premium rounded-[3rem] p-10 border-brand-blue/20"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 flex items-center justify-center border border-brand-blue/20">
                <Layers className="text-brand-blue" size={24} />
              </div>
              <h3 className="font-display font-bold text-3xl text-white">Wholesale Rates</h3>
            </div>

            <div className="space-y-6">
              {wholesale.map((w, i) => (
                <motion.div
                  key={w.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-6 rounded-3xl bg-white/2 hover:bg-white/5 border border-white/5 hover:border-white/10 transition-all group"
                >
                  <div className="flex items-center gap-5">
                    <span className="text-3xl group-hover:scale-125 transition-transform">{w.image}</span>
                    <div>
                      <p className="font-bold text-white tracking-wide">{w.name}</p>
                      <p className="text-slate-500 text-xs">{w.tamil}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-black text-xl text-brand-orange">{w.price}</span>
                    <p className="text-[10px] text-slate-600 font-bold uppercase tracking-wider">Bulk Supply</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a
              href="https://wa.me/919952833686"
              className="mt-10 w-full py-5 rounded-2xl bg-brand-blue hover:bg-sky-500 text-white font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all"
            >
              <ShoppingCart size={18} />
              Enquire Wholesale
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
