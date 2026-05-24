import "./globals.css";

import SmoothScroll
from "@/components/animations/SmoothScroll";

import PageCurtain
from "@/components/animations/PageCurtain";



export default function RootLayout({
children,
}:{
children:React.ReactNode
}){

return(

<html lang="en">

<body>

<PageCurtain />
<SmoothScroll>{children}</SmoothScroll>
</body>

</html>

);

}