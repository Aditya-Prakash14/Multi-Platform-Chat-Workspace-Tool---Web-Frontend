import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import Loader from '../components/Loader';

const Workspace = () => {
  const { id } = useParams();
  const [workspace, setWorkspace] = useState(null);
  const [channels, setChannels] = useState([]);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkspaceData();
  }, [id]);

  useEffect(() => {
    if (selectedChannel) {
      fetchMessages(selectedChannel.id);
    }
  }, [selectedChannel]);

  const fetchWorkspaceData = async () => {
    try {
      const [workspaceRes, channelsRes] = await Promise.all([
        axiosClient.get(`/workspaces/${id}`),
        axiosClient.get(`/channels/workspace/${id}`),
      ]);
      setWorkspace(workspaceRes.data);
      setChannels(channelsRes.data);
      if (channelsRes.data.length > 0) {
        setSelectedChannel(channelsRes.data[0]);
      }
    } catch (error) {
      console.error('Failed to fetch workspace data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (channelId) => {
    try {
      const response = await axiosClient.get(`/messages/channel/${channelId}`);
      setMessages(response.data);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !selectedChannel) return;

    try {
      const response = await axiosClient.post('/messages', {
        content: messageInput,
        channelId: selectedChannel.id,
      });
      setMessages([...messages, response.data]);
      setMessageInput('');
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - Channels */}
      <div className="w-64 bg-indigo-900 text-white">
        <div className="p-4 border-b border-indigo-800">
          <h2 className="text-xl font-bold truncate">{workspace?.name}</h2>
          <p className="text-indigo-300 text-sm">{channels.length} channels</p>
        </div>
        <div className="overflow-y-auto">
          <div className="p-2">
            <p className="px-2 py-1 text-xs font-semibold text-indigo-300 uppercase">Channels</p>
            {channels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setSelectedChannel(channel)}
                className={`w-full text-left px-3 py-2 rounded-md mb-1 flex items-center ${
                  selectedChannel?.id === channel.id
                    ? 'bg-indigo-700'
                    : 'hover:bg-indigo-800'
                }`}
              >
                <span className="mr-2">#</span>
                {channel.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Channel Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center">
            <h3 className="text-lg font-semibold">
              # {selectedChannel?.name || 'Select a channel'}
            </h3>
            {selectedChannel?.description && (
              <span className="ml-4 text-sm text-gray-500">
                {selectedChannel.description}
              </span>
            )}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              <p>No messages yet. Start the conversation!</p>
            </div>
          ) : (
            messages.map((message) => (
              <div key={message.id} className="flex space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {message.user?.username?.charAt(0).toUpperCase()}
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline space-x-2">
                    <span className="font-semibold">
                      {message.user?.displayName || message.user?.username}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(message.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-gray-800 mt-1">{message.content}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 p-4">
          <form onSubmit={handleSendMessage} className="flex space-x-2">
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder={`Message #${selectedChannel?.name || 'channel'}`}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <button
              type="submit"
              disabled={!messageInput.trim()}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Workspace;
