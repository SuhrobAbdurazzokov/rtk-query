import { Card } from "../components/card";
import { Form } from "../components/form";
import { useGetTasksListQuery } from "../store/service/userApi";

export const Home = () => {
    const { data, isLoading } = useGetTasksListQuery("/tasks");

    return (
        <div className="container mx-auto p-6">
            <Form />

            {isLoading ? (
                <h1 className="text-center text-3xl font-bold text-gray-500 animate-pulse">
                    Loading...
                </h1>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                    {data?.map((item) => (
                        <Card key={item.id} {...item} />
                    ))}
                </div>
            )}
        </div>
    );
};
