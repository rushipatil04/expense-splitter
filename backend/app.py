from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow frontend to talk to backend

@app.route("/split", methods=["POST"])
def split_expenses():
    data = request.get_json(force=True) or {}
    friends_input = data.get("friends", [])
    friends = {str(f.get("name", "")).strip(): float(f.get("amount", 0) or 0)
               for f in friends_input if str(f.get("name", "")).strip() != ""}

    if not friends:
        return jsonify({"error": "No valid friends provided."}), 400

    total = float(sum(friends.values()))
    equal_share = total / len(friends)
    balances = {name: paid - equal_share for name, paid in friends.items()}

    payers = [(n, -b) for n, b in balances.items() if b < 0]
    receivers = [(n, b) for n, b in balances.items() if b > 0]

    # Greedy matching payers -> receivers
    settlements = []
    i, j = 0, 0
    while i < len(payers) and j < len(receivers):
        payer, amt_pay = payers[i]
        receiver, amt_recv = receivers[j]
        settled_amt = min(amt_pay, amt_recv)

        settlements.append(f"{payer} should pay {receiver} {settled_amt:.2f}")

        payers[i] = (payer, amt_pay - settled_amt)
        receivers[j] = (receiver, amt_recv - settled_amt)

        if payers[i][1] == 0:
            i += 1
        if receivers[j][1] == 0:
            j += 1

    return jsonify({
        "total": round(total, 2),
        "equal_share": round(equal_share, 2),
        "settlements": settlements
    })

if __name__ == "__main__":
    # Use 5050 to avoid macOS ControlCenter using port 5000
    app.run(debug=True, host="127.0.0.1", port=5050)
