export default function StaticPage({title,children}:{title:string;children:React.ReactNode}){return <div className="prose"><h1>{title}</h1>{children}</div>}
