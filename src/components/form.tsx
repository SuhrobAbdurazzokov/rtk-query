import { useForm } from "react-hook-form";
import { useCreateTaskMutation } from "../store/service/userApi";

interface Inputs {
    title: string;
    description: string;
}

export const Form = () => {
    const { handleSubmit, register, reset } = useForm<Inputs>();
    const [mutate, { isLoading }] = useCreateTaskMutation();

    const submit = (data: Inputs) => {
        mutate(data);
        reset();
    };

    return (
        <form
            onSubmit={handleSubmit(submit)}
            className="bg-white shadow-lg p-6 rounded-xl border w-full max-w-xl mx-auto"
        >
            <h2 className="text-2xl font-bold mb-4 text-center">Create Task</h2>

            <input
                {...register("title")}
                placeholder="Title"
                className="w-full p-2 border rounded mb-3"
                type="text"
            />

            <input
                {...register("description")}
                placeholder="Description"
                className="w-full p-2 border rounded mb-3"
                type="text"
            />

            <button className="w-full bg-green-600 text-white py-2 rounded font-semibold">
                {isLoading ? "Loading..." : "Create"}
            </button>
        </form>
    );
};
