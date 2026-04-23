import { Form, Input, Button, Row, Col } from 'antd';

export const CreativeForm = () => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log('Form maʼlumotlari:', values);
  };

  // Inputlar uchun umumiy klasslar
  // !border-black -> hoshiyani qora qiladi
  // !rounded-none -> yumaloqlikni olib tashlaydi
  // focus:!shadow-none -> ko'k soyani o'chiradi
  const inputClass = " !rounded-none !border-black !h-12 hover:!border-black focus:!border-black focus:!shadow-none";

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-[900px] mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-black tracking-tight">
          Share your creative voice
        </h2>
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-12 max-w-[700px] mx-auto">
          become a contributor to our community. we welcome year-round submissions — 
          essays, art, and music inspired by central asia’s traditions. contribute 
          to the preservation of cultural heritage and submit your work.
        </p>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark={false}
          className="text-left"
        >
          <Row gutter={[32, 0]}>
            <Col xs={24} md={12}>
              <Form.Item
                name="name"
                label={<span className="text-gray-400 uppercase text-xs tracking-widest">Name</span>}
              >
                <Input className={inputClass} />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item
                name="email"
                label={<span className="text-gray-400 uppercase text-xs tracking-widest">Email</span>}
                rules={[{ type: 'email', message: 'Haqiqiy email kiriting!' }]}
              >
                <Input className={inputClass} />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                name="comment"
                label={<span className="text-gray-400 uppercase text-xs tracking-widest">Comment</span>}
              >
                <Input.TextArea 
                  rows={5} 
                  className="!rounded-none !border-black hover:!border-black focus:!border-black focus:!shadow-none !resize-none" 
                />
              </Form.Item>
            </Col>
          </Row>

          <div className="flex justify-center mt-10">
            <Button
              type="primary"
              htmlType="submit"
              className="!bg-[#C14436] !border-none !h-14 !px-16 !text-lg !font-semibold !rounded-none uppercase tracking-widest transition-all duration-300 hover:!bg-black hover:!scale-105 active:scale-95 w-full md:w-auto"
            >
              Submit
            </Button>
          </div>
        </Form>
      </div>
    </section>
  );
};

export default CreativeForm;