export async function clearFriendRequestNotifications({ db, accountId, otherId, }) {
    await db.query("DELETE FROM notifications WHERE kind='friend_request' AND ((account_id=$1 AND subject=$3) OR (account_id=$2 AND subject=$4))", [accountId, otherId, `friend:${otherId}`, `friend:${accountId}`]);
}
