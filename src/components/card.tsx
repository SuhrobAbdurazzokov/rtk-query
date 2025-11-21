import { Link } from "react-router";
import type { TaskList } from "../store/service/userApi";
import {
    useDeleteTaskMutation,
    useUpdateTaskMutation,
} from "../store/service/userApi";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface IUpdate {
    title?: string;
    description?: string;
}

export const Card = ({ description, id, title }: TaskList) => {
    const [deleteTask, { isLoading }] = useDeleteTaskMutation();
    const [toggle, setToggle] = useState(false);
    const [mutateUpdate] = useUpdateTaskMutation();
    const { register, handleSubmit, reset } = useForm<IUpdate>();

    const update = (data: IUpdate) => {
        mutateUpdate({ ...data, id })
            .unwrap()
            .then(() => {
                reset();
                setToggle(false);
            });
    };

    const remove = () => {
        deleteTask(id);
    };

    return (
        <div className="bg-white shadow-lg p-5 rounded-xl border hover:shadow-2xl transition">
            {toggle ? (
                <form onSubmit={handleSubmit(update)}>
                    <input
                        defaultValue={title}
                        {...register("title")}
                        className="w-full p-2 border rounded mb-3"
                        type="text"
                    />
                    <input
                        defaultValue={description}
                        {...register("description")}
                        className="w-full p-2 border rounded mb-3"
                        type="text"
                    />

                    <button className="bg-green-500 text-white px-4 py-2 rounded">
                        Save
                    </button>
                </form>
            ) : (
                <>
                    <h1 className="text-2xl font-bold text-blue-700">
                        <Link to={`/task/${id}`}>{title}</Link>
                    </h1>
                    <p className="text-gray-600 mt-2">{description}</p>

                    <div className="flex gap-4 mt-4">
                        <button
                            onClick={() => setToggle(true)}
                            className="bg-yellow-400 px-4 py-2 rounded font-semibold"
                        >
                            Update
                        </button>

                        <button
                            onClick={remove}
                            className="bg-red-500 text-white px-4 py-2 rounded font-semibold"
                        >
                            {isLoading ? "..." : "Delete"}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};
