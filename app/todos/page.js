import { Suspense } from "react";
import TodosComponent from "../_component/TodosComponent/page";
import SlowComponent1s from "../_component/SlowComponent1s/page";
import SlowComponent2s from "../_component/SlowComponent2s/page";
import SlowComponent3s from "../_component/SlowComponent3s/page";

const Todos  = async () => {
 
    return (
       <div>
        <Suspense fallback={<div>Loading...</div>}>
           <TodosComponent />
        </Suspense>
          <Suspense fallback={<div>Loading...</div>}>
           <SlowComponent1s />
        </Suspense>
         <Suspense fallback={<div>Loading...</div>}>
           <SlowComponent2s />
        </Suspense>
         <Suspense fallback={<div>Loading...</div>}>
           <SlowComponent3s />
        </Suspense>
       </div>
    )
}

export default Todos ;