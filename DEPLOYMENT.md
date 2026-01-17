# Deployment Guide: Going Live 🚀

Follow these steps to host your project and get a public `.vercel.app` link.

---

## Part 1: Set up Cloud Database (MongoDB Atlas)

Since Vercel cannot see the database on your computer, you need a cloud database.

1.  **Create Account:** Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and sign up for a free account.
2.  **Create Cluster:** Choose the **M0 Free Tier** cluster.
3.  **Database Access:** 
    *   Create a user (e.g., `admin`).
    *   **IMPORTANT:** Note down the password you create.
4.  **Network Access:** 
    *   Click "Add IP Address".
    *   Choose **"Allow Access from Anywhere"** (this adds `0.0.0.0/0`).
5.  **Get Connection String:**
    *   Go to "Databases" and click **Connect**.
    *   Choose **"Connect your application"**.
    *   Copy the URI. It looks like this:
      `mongodb+srv://admin:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority`
    *   **Replace `<password>`** with the password you created in step 3.

---

## Part 2: Deploy to Vercel

1.  **Login:** Go to [Vercel.com](https://vercel.com/) and sign in using your **GitHub** account.
2.  **Import Project:**
    *   Click **"Add New"** > **"Project"**.
    *   Find your `localguide` repository and click **Import**.
3.  **Configure Environment Variables:**
    *   Before clicking "Deploy", scroll down to **Environment Variables**.
    *   Add the following 3 variables:

| Name | Value |
| :--- | :--- |
| `MONGODB_URI` | Your connection string from Part 1 |
| `NEXTAUTH_SECRET` | `local_guide_secret_key_12345` (or any random string) |
| `NEXTAUTH_URL` | Your Vercel URL (e.g., `https://localguide.vercel.app`) |

4.  **Hit Deploy!** 
    *   Vercel will build your project. Once finished, you will see a preview and your **Live Link**.

---

## Part 3: Populate Cloud Data

Once your site is live, its database will be empty. To add the sample guides, attractions, and events:

1.  Open your **local** project in VS Code.
2.  Change the `MONGODB_URI` in your local `.env.local` to the **Cloud URI** you got in Part 1.
3.  Run the seed command in your terminal:
    ```bash
    npm run seed
    ```
4.  This will push all the data from your computer to the cloud database!

---

> [!TIP]
> **Why do I need a cloud DB?**
> A local database (`localhost`) only exists on your laptop. A hosted website needs a database that is "always on" in the cloud so it can serve users from anywhere.
