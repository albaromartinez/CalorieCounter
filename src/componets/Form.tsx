import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { ChangeEvent, FormEvent, Dispatch } from 'react'
import categories from '../data/categories'
import type { FormData } from '../types'
import type { ActivityActions, ActivityState } from '../reducers/activity-reducer'
import type { ActivityListProps } from './ActivityList'

type FormProps = {
    dispatch: Dispatch<ActivityActions>,
    state: ActivityState;
}

const initialFormData: FormData = {
    id: uuidv4(),
    categories: 1,
    activity: '',
    calories: 0
};

export default function ({ dispatch, state }: FormProps) {
    const [formData, setFormData] = useState<FormData>(initialFormData);

    useEffect(() => { 
        if (state.activeId) {
            const selectActivity = state.activities.find(activity => activity.id === state.activeId);
            console.log('Selected Activity:', selectActivity);
            console.log('Active ID changed:', state.activeId);
            setFormData(selectActivity!);
        }
    }, [state.activeId]);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const isNumberField = e.target.id === 'calories' || e.target.id === 'categories'; // verify if the field is a number (categories or calories)

        if (isNumberField) {
            // Permitir solo números o vacío
            if (!/^\d*$/.test(e.target.value)) {
                return; // No actualiza el estado → evita NaN
            }
        }

        setFormData({
            ...formData,
            [e.target.id]: isNumberField ? +e.target.value : e.target.value // convert to number if it's a number field
        })
    }

    const isValidActive = () => {
        const { activity, calories } = formData;
        return activity.trim() !== '' && calories > 0;
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: 'SAVE_ACTIVITY', payload: { newActivity: formData } });

        setFormData({ ...initialFormData, id: uuidv4() }); // reset form after submit
    }

    return (

        <form action="POST" onSubmit={handleSubmit} className=' bg-white   shadow p-10 rounded-lg  '>
            <div className='grid grid-cols-1  gap-3 '>

                <label className='font-semibold' htmlFor="categories">Categories:</label>
                <select name="categories" id="categories"
                    className=' border border-slate-300 p-2 rounded-lg w-full bg-white focus:outline-none focus:border-blue-500 focus:border-2'
                    value={formData.categories}
                    onChange={handleChange}>
                    {categories.map(item => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                    ))}Take values to the inputs
                </select>

                <label className='font-semibold' htmlFor="activity">Activity:</label>
                <input type="text" id="activity" name="activity"
                    className='border border-slate-300 p-2 rounded-lg w-full bg-white focus:outline-none focus:border-blue-500 focus:border-2' placeholder='Foods, Drinks, Exercises'
                    value={formData.activity}
                    onChange={handleChange} />

                <label className='font-semibold' htmlFor="calories">Calories:</label>
                <input type="text" id="calories" name="calories"
                    className='border border-slate-300 p-2 rounded-lg w-full bg-white focus:outline-none focus:border-blue-500 focus:border-2 ' placeholder='Enter calories'
                    value={formData.calories}
                    onChange={handleChange} />

                <input type="submit" value={formData.categories === 1 ? "Add food" : "Add exercise"} className='bg-blue-500 text-white py-2 px-4 mt-4 rounded-lg shadow-md disabled:opacity-10'
                    disabled={!isValidActive()} />
            </div>
        </form>
    )
}
