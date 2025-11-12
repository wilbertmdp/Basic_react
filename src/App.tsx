function SayHello(){
  return <>Hello React</>
}


// CONTOH COMPONENT
function App() {
  return <>
  {/* REACT FRAGMENT*/}
  <SayHello/>
  <SayHello/>
  <SayHello/>
  <div>REACT JS</div>
  <div>REACT JS 2</div>
  </>
}

export default App