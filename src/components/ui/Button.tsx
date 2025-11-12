import type { ReactNode } from "react"

function MyButton({children} : {children : ReactNode}){// komponen harus huruf capital
    return <button className="btn btn-primary">
        {children}
    </button>
}

export default MyButton