
export default async function useGetData() {
    const res = await fetch("http://localhost:1337/api/doctors?populate=*");
    if (!res.ok) throw new Error("Failed to fetch doctors",{
      next:{revalidatePath:60}
    });
    return res.json();
  };

