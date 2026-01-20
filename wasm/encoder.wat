(module
  (memory (export "memory") 1)

  ;; encode: output[i] = input[i] + 1
  (func (export "encode") (param $ptr i32) (param $len i32) (result i32)
    (local $i i32)
    (local $out i32)
    (local $val i32)

    (local.set $i (i32.const 0))
    (local.set $out (i32.const 4096))

    (block $exit
      (loop $loop
        local.get $i
        local.get $len
        i32.ge_s
        br_if $exit

        ;; val = input[i] + 1
        local.get $ptr
        local.get $i
        i32.add
        i32.load8_u
        i32.const 1
        i32.add
        local.set $val

        ;; store8(address, value)  ✅ CORRECT ORDER
        local.get $out
        local.get $i
        i32.add      ;; address
        local.get $val
        i32.store8

        local.get $i
        i32.const 1
        i32.add
        local.set $i

        br $loop
      )
    )

    i32.const 4096
  )
)
