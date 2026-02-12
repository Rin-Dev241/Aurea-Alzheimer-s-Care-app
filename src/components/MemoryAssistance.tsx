import { useState, useRef } from "react";
import {
  Users,
  Phone,
  Image as ImageIcon,
  Video,
  Volume2,
  PlayCircle,
  Music,
  Plus,
  Upload,
} from "lucide-react";

type MemoryTab = "contacts" | "photos" | "videos" | "audio";

export function MemoryAssistance() {
  const [activeTab, setActiveTab] =
    useState<MemoryTab>("contacts");
  const photoInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);

  const [people, setPeople] = useState([
    {
      id: "1",
      name: "Cassandra",
      relation: "Your Daughter",
      phone: "(555) 123-4567",
      color: "bg-teal-600",
    },
    {
      id: "2",
      name: "Harvey",
      relation: "Your Son",
      phone: "(555) 987-6543",
      color: "bg-cyan-600",
    },
    {
      id: "3",
      name: "Jessey and Karl",
      relation: "Your Grandchildren",
      phone: "",
      color: "bg-blue-600",
    },
    {
      id: "4",
      name: "Dr. Livara",
      relation: "Your Doctor",
      phone: "(555) 246-8135",
      color: "bg-green-600",
    },
    {
      id: "5",
      name: "Nurse bellezae",
      relation: "Your Caregiver",
      phone: "(555) 369-2580",
      color: "bg-purple-600",
    },
  ]);

  const [showAddContact, setShowAddContact] = useState(false);
  const [newContact, setNewContact] = useState({
    name: "",
    relation: "",
    phone: "",
  });

  const handleAddContact = () => {
    if (newContact.name && newContact.relation) {
      setPeople([
        {
          id: Date.now().toString(),
          name: newContact.name,
          relation: newContact.relation,
          phone: newContact.phone,
          color: "bg-indigo-600", // Default color for new contacts
        },
        ...people,
      ]);
      setNewContact({ name: "", relation: "", phone: "" });
      setShowAddContact(false);
    }
  };

  const [photos, setPhotos] = useState([
    {
      id: "1",
      title: "Noche Buena 2023",
      date: "Dec 2023",
      url: "https://images.unsplash.com/photo-1710186012271-98c22585a76b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxGaWxpcGlubyUyMGZhbWlseSUyMGVhdGluZyUyMGRpbm5lciUyMHRvZ2V0aGVyfGVufDF8fHx8MTc3MDIxMTAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: "2",
      title: "Lolo playing guitar",
      date: "Summer 2022",
      url: "https://images.unsplash.com/photo-1539334313687-25cef4e9b040?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxGaWxpcGlubyUyMGdyYW5kZmF0aGVyJTIwcGxheWluZyUyMGd1aXRhciUyMGZvciUyMGdyYW5kY2hpbGRyZW58ZW58MXx8fHwxNzcwMjExMDE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: "3",
      title: "Ancestral Home",
      date: "1965",
      url: "https://images.unsplash.com/photo-1710657291088-380763c68972?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwZmlsaXBpbm8lMjBmYW1pbHklMjBwaG90byUyMGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MXx8fHwxNzcwMjExMDE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ]);

  const [videos, setVideos] = useState<
    {
      id: string;
      title: string;
      duration: string;
      thumbnailColor: string;
    }[]
  >([]);

  const [audioClips, setAudioClips] = useState<
    {
      id: string;
      title: string;
      duration: string;
      date: string;
    }[]
  >([]);

  const handlePhotoUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const newPhoto = {
        id: Date.now().toString(),
        title: file.name.split(".")[0] || "New Memory",
        date: "Just now",
        url: URL.createObjectURL(file),
      };
      setPhotos([newPhoto, ...photos]);
    }
  };

  const handleVideoUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const newVideo = {
        id: Date.now().toString(),
        title: file.name.split(".")[0] || "New Video",
        duration: "0:00", // Placeholder as we can't easily get duration without loading
        thumbnailColor: "bg-teal-100",
      };
      setVideos([newVideo, ...videos]);
    }
  };

  const handleAudioUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const newAudio = {
        id: Date.now().toString(),
        title: file.name.split(".")[0] || "New Audio Note",
        duration: "0:00", // Placeholder
        date: "Just now",
      };
      setAudioClips([newAudio, ...audioClips]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200 text-center">
        <h2 className="text-gray-800 mb-2 font-bold text-xl">
          Memory Recall
        </h2>
        <p className="text-gray-600">
          Reconnect with your loved ones
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex p-1 bg-gray-200 rounded-xl overflow-x-auto">
        <button
          onClick={() => setActiveTab("contacts")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all ${
            activeTab === "contacts"
              ? "bg-white text-teal-700 shadow-sm"
              : "text-gray-600 hover:bg-gray-300"
          }`}
        >
          <Users className="w-5 h-5" />
          <span>Contacts</span>
        </button>
        <button
          onClick={() => setActiveTab("photos")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all ${
            activeTab === "photos"
              ? "bg-white text-teal-700 shadow-sm"
              : "text-gray-600 hover:bg-gray-300"
          }`}
        >
          <ImageIcon className="w-5 h-5" />
          <span>Photos</span>
        </button>
        <button
          onClick={() => setActiveTab("videos")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all ${
            activeTab === "videos"
              ? "bg-white text-teal-700 shadow-sm"
              : "text-gray-600 hover:bg-gray-300"
          }`}
        >
          <Video className="w-5 h-5" />
          <span>Videos</span>
        </button>
        <button
          onClick={() => setActiveTab("audio")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all ${
            activeTab === "audio"
              ? "bg-white text-teal-700 shadow-sm"
              : "text-gray-600 hover:bg-gray-300"
          }`}
        >
          <Volume2 className="w-5 h-5" />
          <span>Audio</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="min-h-[300px]">
        {activeTab === "contacts" && (
          <div className="space-y-4">
            <button
              onClick={() => setShowAddContact(true)}
              className="w-full bg-teal-50 border-2 border-dashed border-teal-200 rounded-2xl p-4 flex items-center justify-center gap-2 text-teal-700 font-medium hover:bg-teal-100 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Add New Contact</span>
            </button>

            {people.map((person) => (
              <div
                key={person.id}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-200 flex items-center gap-5"
              >
                <div
                  className={`w-16 h-16 ${person.color} rounded-full flex items-center justify-center flex-shrink-0 border-2 border-white shadow-sm`}
                >
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-800 font-semibold text-lg">
                    {person.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-2">
                    {person.relation}
                  </p>
                </div>
                {person.phone && (
                  <a
                    href={`tel:${person.phone}`}
                    className="w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center hover:bg-teal-100 transition-colors border border-teal-200"
                  >
                    <Phone className="w-6 h-6" />
                  </a>
                )}
              </div>
            ))}
            {/* Emergency Contact */}
            <div className="bg-red-50 text-red-700 rounded-2xl p-6 shadow-sm border border-red-200 flex items-center justify-between mt-6">
              <div>
                <h3 className="font-bold text-lg">Emergency</h3>
                <p className="text-sm opacity-80">
                  Immediate help
                </p>
              </div>
              <a
                href="tel:911"
                className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700 transition-colors shadow-md"
              >
                Call 911
              </a>
            </div>

            {/* Add Contact Modal */}
            {showAddContact && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in">
                <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl scale-100 animate-in zoom-in-95">
                  <h3 className="text-xl font-bold mb-4 text-gray-800 text-center">
                    New Contact
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
                        Name
                      </label>
                      <input
                        type="text"
                        value={newContact.name}
                        onChange={(e) =>
                          setNewContact({
                            ...newContact,
                            name: e.target.value,
                          })
                        }
                        className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                        placeholder="e.g. Aunt Anna"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
                        Relation
                      </label>
                      <input
                        type="text"
                        value={newContact.relation}
                        onChange={(e) =>
                          setNewContact({
                            ...newContact,
                            relation: e.target.value,
                          })
                        }
                        className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                        placeholder="e.g. Sister"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
                        Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        value={newContact.phone}
                        onChange={(e) =>
                          setNewContact({
                            ...newContact,
                            phone: e.target.value,
                          })
                        }
                        className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                        placeholder="e.g. 555-1234"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 mt-8">
                    <button
                      onClick={() => setShowAddContact(false)}
                      className="flex-1 py-4 text-gray-600 font-bold hover:bg-gray-100 rounded-2xl transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleAddContact}
                      disabled={
                        !newContact.name || !newContact.relation
                      }
                      className="flex-1 py-4 bg-teal-600 text-white font-bold rounded-2xl hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-teal-200"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "photos" && (
          <div className="space-y-4">
            <div
              onClick={() => photoInputRef.current?.click()}
              className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-100 hover:border-teal-500 hover:text-teal-600 transition-all"
            >
              <input
                type="file"
                accept="image/*"
                className="hidden"
                ref={photoInputRef}
                onChange={handlePhotoUpload}
              />
              <Plus className="w-10 h-10 mb-2" />
              <span className="font-medium">Add New Photo</span>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-white rounded-2xl p-4 shadow-md border border-gray-200"
                >
                  <div className="aspect-video w-full bg-gray-100 rounded-xl overflow-hidden mb-3 relative">
                    <img
                      src={photo.url}
                      alt={photo.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex justify-between items-center px-1">
                    <h3 className="font-semibold text-gray-800">
                      {photo.title}
                    </h3>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {photo.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "videos" && (
          <div className="space-y-4">
            <div
              onClick={() => videoInputRef.current?.click()}
              className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-100 hover:border-teal-500 hover:text-teal-600 transition-all"
            >
              <input
                type="file"
                accept="video/*"
                className="hidden"
                ref={videoInputRef}
                onChange={handleVideoUpload}
              />
              <div className="flex items-center gap-2">
                <Plus className="w-6 h-6" />
                <span className="font-medium">Add Video</span>
              </div>
            </div>

            {videos.map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-2xl p-4 shadow-md border border-gray-200 flex gap-4 items-center"
              >
                <div
                  className={`w-24 h-24 ${video.thumbnailColor} rounded-xl flex items-center justify-center flex-shrink-0 relative`}
                >
                  <PlayCircle className="w-10 h-10 text-gray-700 opacity-50" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-lg mb-1">
                    {video.title}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Duration: {video.duration}
                  </p>
                </div>
                <button className="p-3 bg-teal-50 text-teal-600 rounded-full hover:bg-teal-100">
                  <PlayCircle className="w-8 h-8" />
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "audio" && (
          <div className="space-y-4">
            <div
              onClick={() => audioInputRef.current?.click()}
              className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-100 hover:border-teal-500 hover:text-teal-600 transition-all"
            >
              <input
                type="file"
                accept="audio/*"
                className="hidden"
                ref={audioInputRef}
                onChange={handleAudioUpload}
              />
              <div className="flex items-center gap-2">
                <Plus className="w-6 h-6" />
                <span className="font-medium">Add Audio</span>
              </div>
            </div>

            {audioClips.map((clip) => (
              <div
                key={clip.id}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-200"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                    <Music className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {clip.title}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {clip.date}
                    </p>
                  </div>
                </div>
                <div className="bg-gray-100 h-10 rounded-full flex items-center px-4 gap-3">
                  <button className="text-gray-700 hover:text-teal-600">
                    <PlayCircle className="w-6 h-6" />
                  </button>
                  <div className="flex-1 h-1 bg-gray-300 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-teal-500"></div>
                  </div>
                  <span className="text-xs text-gray-500 font-mono">
                    {clip.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}