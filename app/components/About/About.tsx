import './About.css'

export default function About() {
  return (
    <div className="about">
      <p>
        I’m Ethan, a software engineer currently at Google.
        I build infrastructure for evaluating how language models behave.
      </p>
      <p>
        I studied artificial intelligence at <strong>Carnegie Mellon</strong>. During my internship
        at Amazon, I worked on a distributed system that used various AWS services
        to handle requests for warehouse data.
      </p>
      <p>
        Lately, I’ve been reading about two topics that bring together my interests in
        language models and the systems that run them.
      </p>
      <h2>Mechanistic interpretability</h2>
      <p>
        If a pattern in a model’s activations predicts its answer, how can we tell whether
        the model actually uses that pattern to reach its decision?
      </p>
      <ul>
        <li>Linear probes for detecting what information a model encodes</li>
        <li>Activation patching to test which activations influence an answer</li>
        <li>Circuit discovery to trace how model components work together</li>
      </ul>
      <h2>Inference optimization</h2>
      <p>
        I’m interested in how to serve more requests on the same hardware while keeping the
        wait for the first token short, especially when some prompts are much longer than others.
      </p>
      <ul>
        <li>KV caching to reuse attention keys and values from earlier tokens</li>
        <li>Continuous batching to let new requests join as others finish</li>
        <li>Speculative decoding to verify several proposed tokens in one pass</li>
      </ul>
    </div>
  )
}
