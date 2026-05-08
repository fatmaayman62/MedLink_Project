import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { CreateAComment, DeleteAComment, GetDataPharmacy, UpdateAComment } from "../AllAPIS";
import { CiLocationOn } from "react-icons/ci";
import { BiSolidSend, BiX } from "react-icons/bi"; // Added BiX for canceling edit
import { HiDotsVertical } from "react-icons/hi";
import { FaPhone } from "react-icons/fa6";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@heroui/react";
import { IoStarSharp } from "react-icons/io5";
import { UserContextMain } from "../../ChooseUserPage/UserContext";

function PharmacyProfile() {
  const { id, rate } = useParams();

  const [data, setData] = useState(null);
  const [update, setUpdate] = useState(false);
  const [loading, setLoading] = useState(true);

  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  const { userAuth } = useContext(UserContextMain);
  const userId = userAuth?.id;

  async function getInfo(x) {
    try {
      setLoading(true);
      const response = await GetDataPharmacy(x);
      setData(response);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getInfo(id);
  }, [id]);

  // ➕ CREATE / UPDATE
  async function createReview(obj) {
    if (!update) {
      if (!text.trim()) return;

      let response = await CreateAComment(obj);
      if (response.msg === "Process Done") {
        getInfo(obj.pharmcy_id);
      }
    } else {
      await handleEdit(update, {
        user_id: userId,
        comment: text,
      });
      setUpdate(false);
    }
    setText("");
  }

  // 🗑️ DELETE
  async function handleDelete(commentId) {
    await DeleteAComment(commentId, { user_id: userId });
    getInfo(id);
  }

  // ✏️ START EDIT
  async function handleEdit(Id, x) {
    await UpdateAComment(Id, x);
    getInfo(id);
  }

  // 💾 SAVE EDIT (Local UI update)
  function handleSaveEdit() {
    setData((prev) => ({
      ...prev,
      comments: prev.comments.map((c) =>
        c.Id === editingId ? { ...c, Comm: text } : c,
      ),
    }));
    setEditingId(null);
    setText("");
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-blue-500 font-bold">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 mr-3"></div>
        Loading pharmacy...
      </div>
    );
  }

  if (!data || !data.pharmacy) {
    return (
      <div className="flex flex-col items-center mt-20">
        <h2 className="text-2xl font-bold text-gray-400">Pharmacy not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0b1120] py-10 pt-24 px-4 transition-colors duration-300">
      <div className="max-w-5xl mx-auto bg-white dark:bg-[#1D293D] shadow-2xl rounded-[2.5rem] overflow-hidden">
        
        {/* 🔷 Hero Header Section */}
        <div className="p-6 sm:p-12 border-b border-gray-100 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
            <div className="h-24 w-24 bg-gradient-to-tr from-blue-600 to-indigo-500 text-white text-4xl font-black rounded-3xl shadow-lg flex items-center justify-center transform rotate-3">
              <span className="transform -rotate-3">{data.pharmacy.Name?.charAt(0)}</span>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white capitalize tracking-tight">
                {data.pharmacy.Name}
              </h2>

              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 mt-3">
                {rate && (
                  <div className="flex items-center bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1 rounded-full border border-yellow-200 dark:border-yellow-700">
                    {[...Array(5)].map((_, i) => (
                      <IoStarSharp key={i} className={i < Math.floor(rate) ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"} />
                    ))}
                    <span className="ml-2 font-bold text-yellow-700 dark:text-yellow-400">{rate}</span>
                  </div>
                )}
                <span className="text-gray-500 dark:text-gray-400 font-medium">
                  • {data.comments?.length || 0} reviews
                </span>
              </div>

              <div className="flex flex-wrap justify-center sm:justify-start gap-6 mt-6">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg"><FaPhone size={14}/></div>
                  <span className="font-semibold">{data.pharmacy.Phone}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg"><CiLocationOn size={16}/></div>
                  <span className="font-semibold">{data.pharmacy.Location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-12">
          {/* ✍️ Add / Edit Comment Section */}
          <div className="relative group">
            <label className="block text-sm font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">
              {update ? "Edit your review" : "Share your experience"}
            </label>
            <div className="flex items-center gap-3 bg-gray-50 dark:bg-[#0f1b2d] p-2 rounded-2xl border-2 border-transparent focus-within:border-blue-500 transition-all shadow-inner">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full p-3 bg-transparent outline-none text-gray-700 dark:text-white font-medium"
                placeholder="How was the service?..."
              />

              {update ? (
                <div className="flex gap-1">
                   <button
                    onClick={() => {setUpdate(false); setText("")}}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <BiX className="text-2xl" />
                  </button>
                  <button
                    onClick={() => createReview({ comment: text, user_id: userId })}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-2 rounded-xl transition-all shadow-md"
                  >
                    Update
                  </button>
                </div>
              ) : (
                <button
                  onClick={() =>
                    createReview({
                      comment: text,
                      pharmcy_id: data.pharmacy.Id,
                      user_id: userId,
                    })
                  }
                  disabled={!text.trim()}
                  className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:hover:bg-blue-600 transition-all shadow-lg"
                >
                  <BiSolidSend className="text-xl" />
                </button>
              )}
            </div>
          </div>

          {/* 🧾 Reviews Section */}
          <div className="mt-12">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">User Reviews</h3>
            <div className="space-y-6">
              {data.comments?.length > 0 ? (
                data.comments.map((review) => (
                  <div
                    key={review.Id}
                    className="bg-white dark:bg-[#162133] border border-gray-100 dark:border-gray-800 p-6 rounded-[1.5rem] shadow-sm hover:shadow-md transition-shadow group"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-2xl flex items-center justify-center font-bold text-gray-600 dark:text-gray-300 shadow-inner">
                          {review.user_name?.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white">{review.user_name}</p>
                          <p className="text-xs text-gray-400 font-medium tracking-wide">Verified Patient</p>
                        </div>
                      </div>

                      {userId === review.User_id && (
                        <Dropdown placement="bottom-end" className="dark:bg-[#1D293D] dark:text-white">
                          <DropdownTrigger>
                            <button className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all">
                              <HiDotsVertical size={20} />
                            </button>
                          </DropdownTrigger>
                          <DropdownMenu aria-label="Comment Actions">
                            <DropdownItem
                              onClick={() => {
                                setText(review.Comm);
                                setUpdate(review.Id);
                                window.scrollTo({ top: 200, behavior: 'smooth' });
                              }}
                              key="edit"
                              description="Update your comment"
                              startContent={<div className="w-2 h-2 rounded-full bg-blue-500"/>}
                            >
                              Edit Comment
                            </DropdownItem>
                            <DropdownItem
                              onClick={() => handleDelete(review.Id)}
                              key="delete"
                              color="danger"
                              className="text-danger"
                              description="Permanently remove this"
                              startContent={<div className="w-2 h-2 rounded-full bg-red-500"/>}
                            >
                              Delete Comment
                            </DropdownItem>
                          </DropdownMenu>
                        </Dropdown>
                      )}
                    </div>

                    <div className="mt-4 pl-1 text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                      {review.Comm}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-gray-50 dark:bg-[#0f1b2d] rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-800">
                  <p className="text-gray-500 font-medium">No one has reviewed this pharmacy yet. Be the first!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PharmacyProfile;