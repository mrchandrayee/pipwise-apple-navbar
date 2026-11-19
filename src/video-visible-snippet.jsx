// Source panel visible in the uploaded video (around 2.5 seconds).
// The panel is marked JSX and shows the beginning of a StatsCard component.
// This is a transcription of the legible lines; the recording cuts off
// before the component is complete.

import { motion } from 'framer-motion';
import { ShoppingBag, Users, DollarSign, ArrowUpRight } from 'lucide-react';

const StatsCard = ({ title, value, change, icon: Icon, gradient }) => {
  return (
    <motion.div whileHover={{ y: -5 }} className="glass-card p-6 rounded-2xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-white/60">{title}</p>
          <h2 className="text-2xl font-bold text-white">{value}</h2>
          <p className="flex items-center gap-1 text-sm text-emerald-400">
            <ArrowUpRight size={16} /> {change}%
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// Note: the source panel's lower lines are outside the visible frame.
// The Imports, props, JSX and classes above are what can be read with
// reasonable confidence. `ShoppingBag`, `Users`, `DollarSign`, `Icon`,
// and `gradient` are imported/destructured in the visible snippet, but
// their later use is not visible in this clip.
