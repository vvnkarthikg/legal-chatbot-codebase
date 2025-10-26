import Text from "./Text"

const Starter = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 h-[200px] md:h-[350px] ">
      <div
        className="bg-[#ececf1] h-24 w-24 rounded-full"
        style={{ overflow: "hidden" }}
      >
        <img
          src="/images/gavel-photo.jpg"
          alt="logo"
        className="w-full h-full object-cover"
        />
      </div>
      <h1 className="text-white font-normal text-lg">
        Have a legal question? Start typing...
      </h1>
      <h1 className="text-white font-bold text-2xl">
        <Text />
      </h1>
    </div>
  );
};

export default Starter;
