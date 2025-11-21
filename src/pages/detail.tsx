import { useParams } from "react-router";
import { useGetTaskDetailQuery } from "../store/service/userApi";

export const Detail = () => {
    const { id } = useParams();
    const { data, isLoading } = useGetTaskDetailQuery(id as string);

    return (
        <div className="container mx-auto p-6">
            {isLoading && (
                <h1 className="text-center text-3xl font-bold text-gray-500 animate-pulse">
                    Loading...
                </h1>
            )}

            {data && (
                <div className="bg-white shadow-xl p-6 rounded-xl mt-6">
                    <h1 className="text-red-600 text-5xl font-bold">
                        {data.title}
                    </h1>
                    <p className="text-gray-700 text-xl mt-3">
                        {data.description}
                    </p>
                </div>
            )}
        </div>
    );
};
