const About = () => {
  return (
    <div  className=" h-screen bg-[url('/src/assets/duytu2.jpg')] bg-cover bg-center m-0 p-0  ">
   
      <h1 className="text-3xl font-bold mb-4 text-center">About Me</h1>

      <p className="mb-4 text-center">
        Hi, I'm Suba. I am a passionate web developer learning modern web technologies.
      </p>

      <h2 className="text-xl font-semibold mt-6 text-center">Skills</h2>
      <ul className="ml-6 text-center">
        <li>React</li>
        <li>JavaScript</li>
        <li>Tailwind CSS</li>
        <li>HTML & CSS</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 text-center">Goal</h2>
      <p className="text-center">To become a professional full-stack web developer.</p>

    </div>
  )
}

export default About
