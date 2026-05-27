import { AsideComponentDashboard } from "@/components/dashboard/AsideComponentDashboard"


export default function DashboardLayout({
    children,
    products,
    blogs,
    setting,
    modal,
} : {
    children: React.ReactNode,
    products: React.ReactNode,
    blogs: React.ReactNode,
    setting: React.ReactNode,
    modal: React.ReactNode
}) {
  return (
    <section className="grid grid-cols4- gap-5">
      <AsideComponentDashboard/>
      {/* render components as slot */}
      <section className="grid col-span-3">
        <div className="bg-red-200 p-8">{children}</div>
        {/* slot products */}
        <div className="bg-orange-200 p-8">{products}</div>
        {/* sot blog */}
        <div className="bg-green-200 p-8">{blogs}</div>
        {/* sot setting */}
        <div className="bg-brown-200 p-8">{setting}</div>
      </section>
      {/* {children}
      {products}
      {blogs}
      {setting} */}
      {modal}
    </section>
    
  )
}
