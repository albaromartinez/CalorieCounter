import { useMemo } from 'react'
import type { FormData } from '../types'
import ActivityList from './ActivityList';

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
    return (
        <>
            <h2 className='text-4xl text-white text-center font-black'>Calories Resume</h2>
            <div className=' flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10'>
                <p className='text-white font-bold rounded-full grid grid-cols-1 gap-3 text-center'>
                    <span className='font-black text-orange-600 text-6xl'>
                        {caloriesConsumed}
                    </span>
                    Consumed
                </p>
                <p className='text-white font-bold rounded-full grid grid-cols-1 gap-3 text-center'>
                    <span className='font-black text-orange-600 text-6xl'>
                        {caloriesBurned}
                    </span>
                    Burned
                </p>



            </div>
        </>
    )
}
