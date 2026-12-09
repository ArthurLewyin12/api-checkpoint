import { useEffect, useState } from "react";
import axios from "axios";
import { Sms, Call, Global, Location, Building, SearchNormal1, Danger, Refresh } from "iconsax-reactjs";

const API_URL = "https://jsonplaceholder.typicode.com/users";

// initials for the avatar: "Leanne Graham" -> "LG"
function getInitials(name) {
  return name
    .replace(/^(Mrs?|Ms|Dr)\.\s+/, "")
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  // GET the users with axios when the component is displayed (and when "Try again" is clicked)
  useEffect(() => {
    const controller = new AbortController();

    const getUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(API_URL, { signal: controller.signal });
        setListOfUser(response.data); // axios already parsed the JSON
      } catch (err) {
        if (axios.isCancel(err)) return; // the component was removed before the answer
        setError(
          err.response
            ? `The server answered with an error (${err.response.status}).`
            : "We couldn't reach the server. Check your internet connection."
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    getUsers();

    // cleanup: cancel the request if the component disappears
    return () => controller.abort();
  }, [reloadCount]);

  const query = search.trim().toLowerCase();
  const visibleUsers = listOfUser.filter((user) =>
    [user.name, user.username, user.address.city, user.company.name].some((value) =>
      value.toLowerCase().includes(query)
    )
  );

  return (
    <main className="directory">
      <header className="directory__header">
        <div>
          <h1>Users</h1>
          <p className="directory__subtitle">
            {loading ? "Loading..." : error ? "Users not loaded" : `${listOfUser.length} people`} · data from JSONPlaceholder
          </p>
        </div>

        <label className="search">
          <SearchNormal1 size={18} color="currentColor" />
          <span className="visually-hidden">Search a user</span>
          <input
            type="search"
            placeholder="Search by name, city or company"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            disabled={loading || error !== null}
          />
        </label>
      </header>

      {loading && (
        <ul className="user-list" aria-busy="true" aria-label="Loading users">
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className="user user--placeholder" />
          ))}
        </ul>
      )}

      {error && (
        <div className="message message--error" role="alert">
          <Danger size={22} color="currentColor" />
          <p>{error}</p>
          <button type="button" onClick={() => setReloadCount((count) => count + 1)}>
            <Refresh size={16} color="currentColor" /> Try again
          </button>
        </div>
      )}

      {!loading && !error && visibleUsers.length === 0 && (
        <p className="message">No user matches "{search}".</p>
      )}

      {!loading && !error && visibleUsers.length > 0 && (
        <ul className="user-list">
          {visibleUsers.map((user) => (
            <li key={user.id} className="user">
              <div className={`user__avatar user__avatar--${user.id % 5}`} aria-hidden="true">
                {getInitials(user.name)}
              </div>

              <div className="user__identity">
                <h2 className="user__name">{user.name}</h2>
                <p className="user__username">@{user.username}</p>
              </div>

              <ul className="user__contact">
                <li>
                  <Sms size={16} color="currentColor" />
                  <a href={`mailto:${user.email}`}>{user.email.toLowerCase()}</a>
                </li>
                <li>
                  <Call size={16} color="currentColor" />
                  <a href={`tel:${user.phone.split(" ")[0]}`}>{user.phone}</a>
                </li>
                <li>
                  <Global size={16} color="currentColor" />
                  <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
                    {user.website}
                  </a>
                </li>
              </ul>

              <div className="user__work">
                <p>
                  <Building size={16} color="currentColor" />
                  <strong>{user.company.name}</strong>
                </p>
                <p className="user__catchphrase">“{user.company.catchPhrase}”</p>
                <p>
                  <Location size={16} color="currentColor" />
                  {user.address.street}, {user.address.city}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default UserList;
