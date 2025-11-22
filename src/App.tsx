import Form from "./componets/Form"
import ActivityList from "./componets/ActivityList"
import CalorieTracker from "./componets/CalorieTracker"
import { useEffect, useMemo, useReducer } from "react"
import { ActivityReducer, inicialState } from "./reducers/activity-reducer"
import Footer from "./componets/Footer"

function App() {

  const [state, dispatch] = useReducer(ActivityReducer, inicialState);

  useEffect(() => {
    localStorage.setItem('activities', JSON.stringify(state.activities));
  }, [state.activities]);

  const canActivitiesBeReset = useMemo(() => state.activities.length > 0, [state.activities]);
  return (
    <div className="h-auto bg-gradient-to-r from-indigo-500 from-4% via-sky-500 via-15% to-emerald-500 to-80% ...">

      <header className=" py-4 box-shadow-md bg-zinc-800/50 backdrop-blur-sm">
        <div className=" max-w-4xl mx-auto flex items-center justify-between  ">
          <h1 className=" text-2xl text-white font-bold text-center uppercase">Calorie Counter</h1>
          <button className=" bg-blue-500 text-white py-1 px-5 rounded shadow-2xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:not-enabled:" disabled={!canActivitiesBeReset}
          onClick={() => dispatch({ type: "RESET_ACTIVITIES" })}>Restart Activities</button>
        </div>
      </header>


      <section className=" py-20 px-5">
        <div className="max-w-lg mx-auto">
          <Form
            dispatch={dispatch}
            state={state}
          />
        </div>
      </section>

      <section className="bg-gray-800 py-10">
        <div className="max-w-4xl mx-auto">
          <CalorieTracker
            activities={state.activities}
          />
        </div>
      </section>
      
      <section className="p-10 mx-auto max-w-full  bg-zinc-800/50 ">
        <ActivityList
          activities={state.activities}
          dispatch={dispatch}
        />
      </section>
      <footer className="text-white text-center p-5 bg-gray-900">
        <Footer></Footer>
      </footer>

    </div>
  )
}

export default App
