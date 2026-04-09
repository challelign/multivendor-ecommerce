import { MessagesView } from "@/modules/chat/ui/views/messages-view";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Messages | hulubedej Marketplace",
  description:
    "Manage your conversations with buyers and sellers on hulubedej.",
};

const MessagesPage = () => {
  return <MessagesView />;
};

export default MessagesPage;
