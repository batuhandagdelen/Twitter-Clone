import React from "react";
import getUserName from "../../utils/get-user-name";
import relativeTime from "dayjs/plugin/relativeTime";
import dayjs from "dayjs";
import "dayjs/locale/tr";
import { MdEdit } from "react-icons/md";

// dayjs kurulumu
dayjs.extend(relativeTime);

const UserInfo = ({ tweet }) => {
  // tarihi formatla
  let date = tweet.createdAt?.toDate();

  date = dayjs(date).locale("tr").fromNow();

  return (
    <div className="flex items-center gap-2 whitespace-nowrap text-gray-400">
      <p className="text-white font-semibold">{tweet.user.name}</p>
      <p className="text-sm">{getUserName(tweet.user.name)}</p>
      <p className="text-xs">{date}</p>

      {tweet.isEdited && (
        <div>
          <MdEdit className="md:hidden" />

          <span className="max-md:hidden text-sm">* düzenlendi</span>
        </div>
      )}
    </div>
  );
};

export default UserInfo;
