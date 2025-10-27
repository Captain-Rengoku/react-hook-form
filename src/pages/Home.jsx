import { useForm } from "react-hook-form";
import { LoaderPinwheel } from "lucide-react";

const Home = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 5000));
    console.log(data);
    alert(`FormData Submitted: ${JSON.stringify(data, null, 2)}`);
  };

  return (
    <div className="min-h-[95svh] bg-slate-950 flex flex-col items-center justify-center p-6 text-white">
      <div className="w-full sm:max-w-3xl bg-slate-900 rounded-2xl p-8 shadow-xl backdrop-blur-md">
        <h1 className="text-2xl sm:text-3xl font-bold text-indigo-400 mb-6 text-center">
          React Hook Form Demo
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* First Name */}
          <div className="flex flex-col">
            <label className="text-sm text-indigo-300 font-semibold mb-1">
              First Name:
            </label>
            <input
              type="text"
              placeholder="Enter first name"
              className={`p-2 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 ${
                errors.firstName
                  ? "focus:ring-red-400"
                  : "focus:ring-indigo-500"
              }`}
              {...register("firstName", {
                required: "First name is required",
                minLength: {
                  value: 4,
                  message: "First name must be at least 4 characters long",
                },
                maxLength: {
                  value: 10,
                  message: "First name maximum 10 characters long",
                },
              })}
            />
            {errors.firstName && (
              <p className="text-red-400 text-sm mt-1">
                {errors.firstName.message}
              </p>
            )}
          </div>

          {/* Middle Name */}
          <div className="flex flex-col">
            <label className="text-sm text-indigo-300 font-semibold mb-1">
              Middle Name:
            </label>
            <input
              type="text"
              placeholder="Enter middle name (optional)"
              className="p-2 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register("middleName")}
            />
          </div>

          {/* Last Name */}
          <div className="flex flex-col">
            <label className="text-sm text-indigo-300 font-semibold mb-1">
              Last Name:
            </label>
            <input
              type="text"
              placeholder="Enter last name"
              className={`p-2 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 ${
                errors.lastName ? "focus:ring-red-400" : "focus:ring-indigo-500"
              }`}
              {...register("lastName", {
                required: "Last name is required",
                minLength: {
                  value: 4,
                  message: "Last name must be at least 4 characters long",
                },
                maxLength: {
                  value: 10,
                  message: "Last name maximum 10 characters long",
                },
                pattern: {
                  value: /^[A-Za-z]+$/i,
                  message: "Last Name is not as per the rules (letters only)",
                },
              })}
            />
            {errors.lastName && (
              <p className="text-red-400 text-sm mt-1">
                {errors.lastName.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`flex justify-center items-center w-full py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-semibold transition duration-300 ${
              isSubmitting ? "cursor-not-allowed" : "cursor-pointer"
            }`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="flex justify-center items-center gap-1">
                <LoaderPinwheel className="animate-spin" />
                Submitting...
              </span>
            ) : (
              "Submit"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Home;
