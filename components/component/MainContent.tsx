import PostForm from "./PostForm";
import PostList from "./PostList";
import Link from "next/link";

//https://github.com/safak/next-social/blob/completed/src

interface UserData {
  id: string;
  username: string | null;
  image: string | null;
}

interface LeftSidebarProps {
  currentLoginUserData: UserData | null;
  selectedPurpose?: string;
}

export default function MainContent({
  currentLoginUserData,
  selectedPurpose,
}: LeftSidebarProps) {
  const filters = [
    { label: "すべて", value: "" },
    { label: "仕事", value: "WORK" },
    { label: "学習", value: "STUDY" },
    { label: "趣味", value: "HOBBY" },
  ] as const;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 flex flex-col h-full overflow-hidden">
      <div className="mb-3">
        <PostForm currentLoginUserData={currentLoginUserData} />
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map((filter) => {
          const isActive = (selectedPurpose ?? "") === filter.value;
          const href = filter.value ? `/?purpose=${filter.value}` : "/";

          return (
            <Link
              key={filter.label}
              href={href}
              className={`rounded-full px-3 py-1 text-sm border transition-colors ${
                isActive
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {filter.label}
            </Link>
          );
        })}
      </div>
      <div className="flex-1 overflow-y-auto">
        <PostList purpose={selectedPurpose} />
      </div>
    </div>
  );
}
