
type CalorieDisplayPops = {
    calorie: number;
    text: string;
}
export default function CalorieDisplay({ calorie, text }: CalorieDisplayPops) {
   
    return (
        <p className='text-white font-bold rounded-full grid grid-cols-1 gap-3 text-center'>
            <span className={`font-black ${ text === 'Burned' ? 'text-orange-600' : text === 'Consumed' ?  'text-green-600' : 'text-white'} text-6xl`}>
                {calorie}
            </span>
            {text}
        </p>

    )
}
