interface ServiceCardProps {
  service: {
    id: number;
    name: string;
    description: string;
    processingTime: string;
  };
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-xl transition">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
        {service.name}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 mt-2">
        {service.description}
      </p>
      <p className="text-gray-500 dark:text-gray-400 mt-4 font-medium">
        Processing Time: {service.processingTime}
      </p>
    </div>
  );
}
