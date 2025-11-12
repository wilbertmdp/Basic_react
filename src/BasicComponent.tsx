import { Button } from "react-bootstrap"
import MyButton from "./components/ui/Button"
import StateCounter from "./components/StateCounter"

// parent component
function BasicComponent(){// sama dengan nama file
    return <>
        <MyButton>
            Simpan
        </MyButton><br />
        <Button variant='warning'>TEST Component Lagi</Button>
        <StateCounter/>
    </>
}

export default BasicComponent