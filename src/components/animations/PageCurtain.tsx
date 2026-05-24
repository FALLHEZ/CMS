"use client";

import { motion } from "framer-motion";

export default function PageCurtain(){

return(

<motion.div

initial={{scaleY:1}}

animate={{scaleY:0}}

transition={{

duration:1.6,

ease:[0.76,0,0.24,1]

}}

style={{

transformOrigin:"top"

}}

className="
fixed
top-0
left-0
w-full
h-screen
bg-white
z-[999]
"
/>

);

}