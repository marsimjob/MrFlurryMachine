using System;
using System.Collections.Generic;
using System.Text;

namespace MrFlurryMachine
{
    public class AfterEightDecorator : MrFlurryDecorator
    {
        public AfterEightDecorator(IMrFlurry mrFlurry) : base(mrFlurry) { }
        public override string Describe()
        {
           return  _mrFlurry.Describe() + " Fresh, Minty, sweet After Eight on top!";
        }
        public override string Serve()
        {
            return "After Eight " + _mrFlurry.Serve();
        }
    }
    }
