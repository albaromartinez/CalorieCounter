import { use, useMemo } from 'react'
import type { FormData } from '../types'
import CalorieDisplay from  './CalorieDisplay';

type CalorieTrackerProps = {
    activities: FormData[];
}
export default function CalorieTracker({ activities }: CalorieTrackerProps) {
    const caloriesConsumed = useMemo(() => {
        return activities.reduce((total, activity) => activity.categories === 1 ? total + activity.calories : total, 0);
    }, [activities])

    const caloriesBurned = useMemo(() => {
        return activities.reduce((total, activity) => activity.categories === 2 ? total + activity.calories : total, 0);
    }, [activities])

    const netCalories = useMemo(() => caloriesConsumed - caloriesBurned, [activities]);
    return (
        <>
            <h2 className='text-4xl text-white text-center font-black'>Calories Resume</h2>
            <div className=' flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10'>
                <CalorieDisplay
                    calorie={caloriesConsumed}
                    text="Consumed"
                />
                <CalorieDisplay
                    calorie={caloriesBurned}
                    text="Burned"
                />
                <CalorieDisplay
                    calorie={netCalories}
                    text="Difference"
                />

            </div>
        </>
    )
}
