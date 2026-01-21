from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from db import tasks_collection

app = FastAPI(title="QuickTask Analytics Service")

# 🔴 ADD THIS BLOCK (VERY IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# 🔴 END BLOCK


@app.get("/analytics/user-stats/{user_id}")
def user_stats(user_id: str):
    total = tasks_collection.count_documents({"userId": user_id})
    completed = tasks_collection.count_documents(
        {"userId": user_id, "status": "Completed"}
    )
    pending = total - completed
    completion_rate = (completed / total * 100) if total > 0 else 0

    return {
        "totalTasks": total,
        "completedTasks": completed,
        "pendingTasks": pending,
        "completionRate": round(2, completion_rate),
    }


@app.get("/analytics/productivity/{user_id}")
def productivity(user_id: str):
    pipeline = [
        {"$match": {"userId": user_id, "status": "Completed"}},
        {
            "$group": {
                "_id": {
                    "$dateToString": {
                        "format": "%Y-%m-%d",
                        "date": "$updatedAt",
                    }
                },
                "count": {"$sum": 1},
            }
        },
        {"$sort": {"_id": 1}},
    ]

    result = list(tasks_collection.aggregate(pipeline))
    return {"dailyCompletion": result}
