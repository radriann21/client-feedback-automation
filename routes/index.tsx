import { Head } from "fresh/runtime";
import { define } from "@/utils.ts";
import { FormContainer } from "@/components/FormContainer.tsx";

export default define.page(function Home() {
  return (
    <>
      <Head>
        <title>Automation Practice</title>
      </Head>
      <div class="px-4 py-8 mx-auto fresh-gradient min-h-screen flex items-center justify-center">
        <FormContainer />
      </div>
    </>
  );
});
