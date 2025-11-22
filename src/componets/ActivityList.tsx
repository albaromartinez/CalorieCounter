import { use, useMemo } from 'react'
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import type { Dispatch } from 'react'
import categories from '../data/categories'
import type { FormData } from '../types'
import type { ActivityActions } from '../reducers/activity-reducer'

export type ActivityListProps = {
    activities: FormData[],
    dispatch: Dispatch<ActivityActions>
}

export default function ActivityList({ activities, dispatch }: ActivityListProps) {
    const categoryName = useMemo(() => (category: FormData['categories']) => {
        return categories.map(cat => cat.id === category ? cat.name : '')
    }, [activities])

    const isEmpty = useMemo(() => activities.length === 0, [activities]);

    return (
        <>
            <h2 className=" text-4xl font-bold text-white text-center">Activities and Foods</h2>

            {isEmpty && <p className=' text-white text-center mt-10 '>No activities added yet.</p>} {/*Show message if no activities */}

            {activities.map((item) => (
                <div key={item.id} className='max-w-3xl mx-auto px-5 py-10 bg-amber-50 mt-5 flex justify-between shadow-md rounded-md'>
                    <div className='space-y-2 relative px-5'>
                        <p
                            className={`
                            absolute  -top-8 -left-8 px-10 py-2 text-white uppercase font-bold ${item.categories === 1 ? 'bg-lime-500' : item.categories === 2 ? 'bg-orange-500' : ''}`
                            }
                        >
                            {categoryName(item.categories)}
                        </p>
                        <p className=' text-2xl font-bold pt-5 '>{item.activity}</p>
                        <p className='text-3xl font-black text-lime-500 pt-2 '>{item.calories} <span> Calories</span>  </p>
                    </div>
                    <div className='space-y-2 relative px-5 flex flex-col justify-center items-center'>
                        <button onClick={() => dispatch({ type: "SET-ACTIVEID", payload: { id: item.id } })}>
                            <PencilIcon className="w-6 h-6 text-lime-600 cursor-pointer" />
                        </button>
                        <button onClick={() => dispatch({ type: "DELETE_ACTIVITY", payload: { id: item.id } })}>
                            <TrashIcon className="w-6 h-6 text-red-600 cursor-pointer mt-5" />
                        </button>
                    </div>
                </div>
            ))}
        </>
    )
}
